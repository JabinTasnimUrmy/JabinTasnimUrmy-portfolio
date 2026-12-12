package store

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"sync"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/contact"
)

// Memory is an in-process Store used for local development and tests.
type Memory struct {
	mu       sync.Mutex
	messages []contact.Message
}

// NewMemory returns an empty in-memory store.
func NewMemory() *Memory { return &Memory{} }

func (s *Memory) Save(_ context.Context, m *contact.Message) error {
	if m.ID == "" {
		buf := make([]byte, 12)
		if _, err := rand.Read(buf); err != nil {
			return err
		}
		m.ID = hex.EncodeToString(buf)
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	s.messages = append(s.messages, *m)
	return nil
}

func (s *Memory) Count(context.Context) (int64, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return int64(len(s.messages)), nil
}

// All returns a copy of the stored messages (used by tests).
func (s *Memory) All() []contact.Message {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]contact.Message(nil), s.messages...)
}

func (s *Memory) Ping(context.Context) error  { return nil }
func (s *Memory) Close(context.Context) error { return nil }
