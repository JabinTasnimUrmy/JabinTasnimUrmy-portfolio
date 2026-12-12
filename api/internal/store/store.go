// Package store persists contact messages.
package store

import (
	"context"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/contact"
)

// Store saves messages. Implementations must be safe for concurrent use.
type Store interface {
	Save(ctx context.Context, m *contact.Message) error
	Count(ctx context.Context) (int64, error)
	Ping(ctx context.Context) error
	Close(ctx context.Context) error
}
