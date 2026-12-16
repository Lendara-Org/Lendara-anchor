-- name: UpsertWaitlistEntry :exec
INSERT INTO waitlist_entries (name, email, company, interest, lang)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (lower(email)) DO UPDATE
SET name = EXCLUDED.name,
    company = EXCLUDED.company,
    interest = EXCLUDED.interest,
    lang = EXCLUDED.lang,
    updated_at = now();
