package contact

import (
	"strings"
	"testing"
)

func TestNormalize(t *testing.T) {
	got := Input{Name: "  Ada  ", Email: " Ada@Example.COM ", Message: "  hi there friend  "}.Normalize()
	if got.Name != "Ada" || got.Email != "ada@example.com" || got.Message != "hi there friend" {
		t.Fatalf("unexpected normalization: %+v", got)
	}
}

func TestValidate(t *testing.T) {
	valid := Input{Name: "Ada Lovelace", Email: "ada@example.com", Message: "Hello, I would like to talk."}
	tests := []struct {
		name    string
		mutate  func(*Input)
		wantErr []string
	}{
		{"valid", func(*Input) {}, nil},
		{"short name", func(in *Input) { in.Name = "A" }, []string{"name"}},
		{"long name", func(in *Input) { in.Name = strings.Repeat("a", MaxName+1) }, []string{"name"}},
		{"bad email", func(in *Input) { in.Email = "not-an-email" }, []string{"email"}},
		{"email without tld", func(in *Input) { in.Email = "ada@localhost" }, []string{"email"}},
		{"display-name email", func(in *Input) { in.Email = "Ada <ada@example.com>" }, []string{"email"}},
		{"short message", func(in *Input) { in.Message = "hi" }, []string{"message"}},
		{"unicode name counts runes", func(in *Input) { in.Name = "Zoë" }, nil},
		{"everything wrong", func(in *Input) { *in = Input{} }, []string{"name", "email", "message"}},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			in := valid
			tc.mutate(&in)
			errs := in.Validate()
			if len(errs) != len(tc.wantErr) {
				t.Fatalf("got errors %v, want fields %v", errs, tc.wantErr)
			}
			for _, field := range tc.wantErr {
				if _, ok := errs[field]; !ok {
					t.Errorf("expected an error for %q, got %v", field, errs)
				}
			}
		})
	}
}

func TestIsSpam(t *testing.T) {
	if (Input{Website: "http://spam.example"}).Normalize().IsSpam() != true {
		t.Fatal("honeypot should be detected")
	}
	if (Input{}).IsSpam() {
		t.Fatal("empty honeypot is not spam")
	}
}
