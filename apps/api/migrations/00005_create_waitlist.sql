-- +goose Up
-- People who asked to hear from Lendara (landing waitlist form). One row per
-- email: signing up again updates the row instead of failing, so the API
-- does not reveal who is already on the list.
CREATE TABLE waitlist_entries (
    id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
    name       text        NOT NULL,
    email      text        NOT NULL,
    company    text,
    -- anchor, shield, tokenization or all (validated by the API).
    interest   text        NOT NULL,
    lang       text        NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX waitlist_entries_email_idx ON waitlist_entries (lower(email));

-- +goose Down
DROP TABLE waitlist_entries;
