package store

import (
	"context"
	"sync"
	"testing"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/contact"
)

func TestMemoryConcurrentSaves(t *testing.T) {
	s := NewMemory()
	var wg sync.WaitGroup
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if err := s.Save(context.Background(), &contact.Message{Name: "x"}); err != nil {
				t.Error(err)
			}
		}()
	}
	wg.Wait()
	n, _ := s.Count(context.Background())
	if n != 50 {
		t.Fatalf("count = %d, want 50", n)
	}
	seen := map[string]bool{}
	for _, m := range s.All() {
		if m.ID == "" || seen[m.ID] {
			t.Fatalf("ids must be unique and non-empty, got %q", m.ID)
		}
		seen[m.ID] = true
	}
}
