// Package waitlist stores the contacts from the landing's waitlist form.
package waitlist

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/Lendara-Org/Lendara-anchor/apps/api/internal/db"
)

// Entry is one contact on the waitlist.
type Entry struct {
	Name     string
	Email    string
	Company  *string
	Interest string
	Lang     string
}

// Store persists waitlist entries.
type Store struct {
	pool *pgxpool.Pool
}

// NewStore returns a Store backed by pool.
func NewStore(pool *pgxpool.Pool) *Store {
	return &Store{pool: pool}
}

// Join adds the entry, or updates the one with the same email (case
// insensitive).
func (s *Store) Join(ctx context.Context, e Entry) error {
	return db.New(s.pool).UpsertWaitlistEntry(ctx, db.UpsertWaitlistEntryParams{
		Name:     e.Name,
		Email:    e.Email,
		Company:  e.Company,
		Interest: e.Interest,
		Lang:     e.Lang,
	})
}
