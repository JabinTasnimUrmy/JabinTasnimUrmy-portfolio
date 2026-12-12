package store

import (
	"context"
	"os"
	"testing"
	"time"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/contact"
)

// Integration test: runs only when MONGO_URI is set (CI starts a MongoDB service container).
func TestMongoSaveAndCount(t *testing.T) {
	uri := os.Getenv("MONGO_URI")
	if uri == "" {
		t.Skip("MONGO_URI not set; skipping MongoDB integration test")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()

	s, err := NewMongo(ctx, uri, "portfolio_test", "messages_"+time.Now().Format("150405.000000"))
	if err != nil {
		t.Fatal(err)
	}
	defer func() {
		_ = s.coll.Drop(ctx)
		_ = s.Close(ctx)
	}()

	m := &contact.Message{Name: "Ada", Email: "ada@example.com", Body: "Hello from the test", CreatedAt: time.Now().UTC()}
	if err := s.Save(ctx, m); err != nil {
		t.Fatal(err)
	}
	if len(m.ID) != 24 {
		t.Fatalf("expected a 24-char ObjectID hex, got %q", m.ID)
	}
	n, err := s.Count(ctx)
	if err != nil || n != 1 {
		t.Fatalf("count = %d, err = %v; want 1, nil", n, err)
	}
}
