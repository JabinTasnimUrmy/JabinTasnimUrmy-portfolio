package httpapi

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/contact"
	"github.com/JabinTasnimUrmy/portfolio/api/internal/store"
)

const origin = "https://jabintasnimurmy.com"

func newTestServer(st store.Store, perMinute, burst int) http.Handler {
	if st == nil {
		st = store.NewMemory()
	}
	cfg := Config{AllowedOrigins: []string{origin}, IPSalt: "test"}
	return New(cfg, st, NewRateLimiter(perMinute, burst), nil).Handler()
}

func post(t *testing.T, h http.Handler, body string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodPost, "/api/contact", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", origin)
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

const validBody = `{"name":"Ada Lovelace","email":"ada@example.com","message":"Hello, I would like to talk."}`

func TestContactCreatesMessage(t *testing.T) {
	mem := store.NewMemory()
	rec := post(t, newTestServer(mem, 60, 10), validBody)

	if rec.Code != http.StatusCreated {
		t.Fatalf("status = %d, body = %s", rec.Code, rec.Body)
	}
	if got := rec.Header().Get("Access-Control-Allow-Origin"); got != origin {
		t.Errorf("CORS origin = %q", got)
	}
	msgs := mem.All()
	if len(msgs) != 1 || msgs[0].Email != "ada@example.com" || msgs[0].IPHash == "" {
		t.Fatalf("unexpected stored messages: %+v", msgs)
	}
	if strings.Contains(msgs[0].IPHash, "192.0.2") {
		t.Error("raw IP must not be stored")
	}
}

func TestContactValidationErrors(t *testing.T) {
	rec := post(t, newTestServer(nil, 60, 10), `{"name":"A","email":"nope","message":"hi"}`)
	if rec.Code != http.StatusUnprocessableEntity {
		t.Fatalf("status = %d", rec.Code)
	}
	var body struct {
		Fields map[string]string `json:"fields"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	for _, f := range []string{"name", "email", "message"} {
		if body.Fields[f] == "" {
			t.Errorf("missing error for %s", f)
		}
	}
}

func TestContactRejectsBadJSON(t *testing.T) {
	cases := map[string]string{
		"malformed":     `{"name":`,
		"unknown field": `{"name":"Ada","email":"ada@example.com","message":"Hello there!!","admin":true}`,
	}
	for name, body := range cases {
		t.Run(name, func(t *testing.T) {
			if rec := post(t, newTestServer(nil, 60, 10), body); rec.Code != http.StatusBadRequest {
				t.Fatalf("status = %d", rec.Code)
			}
		})
	}
}

func TestContactBodyTooLarge(t *testing.T) {
	big := `{"name":"Ada","email":"ada@example.com","message":"` + strings.Repeat("x", 20000) + `"}`
	if rec := post(t, newTestServer(nil, 60, 10), big); rec.Code != http.StatusRequestEntityTooLarge {
		t.Fatalf("status = %d", rec.Code)
	}
}

func TestHoneypotIsAcceptedButNotStored(t *testing.T) {
	mem := store.NewMemory()
	body := `{"name":"Bot","email":"bot@example.com","message":"Buy cheap things now","website":"http://spam"}`
	rec := post(t, newTestServer(mem, 60, 10), body)
	if rec.Code != http.StatusAccepted {
		t.Fatalf("status = %d", rec.Code)
	}
	if n, _ := mem.Count(context.Background()); n != 0 {
		t.Fatal("spam must not be stored")
	}
}

func TestRateLimit(t *testing.T) {
	h := newTestServer(nil, 1, 2)
	codes := []int{post(t, h, validBody).Code, post(t, h, validBody).Code, post(t, h, validBody).Code}
	if codes[0] != http.StatusCreated || codes[1] != http.StatusCreated || codes[2] != http.StatusTooManyRequests {
		t.Fatalf("codes = %v", codes)
	}
}

func TestCORSPreflight(t *testing.T) {
	h := newTestServer(nil, 60, 10)
	for _, tc := range []struct {
		origin string
		want   int
	}{{origin, http.StatusNoContent}, {"https://evil.example", http.StatusForbidden}} {
		req := httptest.NewRequest(http.MethodOptions, "/api/contact", nil)
		req.Header.Set("Origin", tc.origin)
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, req)
		if rec.Code != tc.want {
			t.Errorf("origin %s: status = %d, want %d", tc.origin, rec.Code, tc.want)
		}
	}
}

// failingStore simulates a database outage.
type failingStore struct{ *store.Memory }

func (failingStore) Save(context.Context, *contact.Message) error { return errors.New("db down") }
func (failingStore) Ping(context.Context) error                   { return errors.New("db down") }

func TestStoreFailures(t *testing.T) {
	h := newTestServer(failingStore{store.NewMemory()}, 60, 10)
	if rec := post(t, h, validBody); rec.Code != http.StatusServiceUnavailable {
		t.Fatalf("contact status = %d", rec.Code)
	}
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/readyz", nil))
	if rec.Code != http.StatusServiceUnavailable {
		t.Fatalf("readyz status = %d", rec.Code)
	}
}

func TestHealthAndMethodRouting(t *testing.T) {
	h := newTestServer(nil, 60, 10)
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/healthz", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("healthz = %d", rec.Code)
	}
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/contact", nil))
	if rec.Code != http.StatusMethodNotAllowed {
		t.Fatalf("GET /api/contact = %d, want 405", rec.Code)
	}
}
