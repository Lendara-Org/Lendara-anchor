package server

import (
	"net/http"
	"strings"
	"testing"

	"github.com/google/uuid"
)

func TestJoinWaitlist(t *testing.T) {
	e := newSEP24Env(t)
	// Unique per run: the test database keeps rows between runs.
	email := "Ada." + uuid.NewString()[:8] + "@example.com"

	rec := e.widgetDo(t, http.MethodPost, "/waitlist", "", map[string]any{
		"name": "  Ada  ", "email": email, "company": " ", "interest": "anchor", "lang": "es",
	})
	if rec.Code != http.StatusNoContent {
		t.Fatalf("first sign-up: status = %d, body = %s", rec.Code, rec.Body)
	}
	// Same email in another case: updates the entry and answers the same.
	rec = e.widgetDo(t, http.MethodPost, "/waitlist", "", map[string]any{
		"name": "Ada Lovelace", "email": strings.ToLower(email), "company": "Analytical", "interest": "all",
	})
	if rec.Code != http.StatusNoContent {
		t.Fatalf("second sign-up: status = %d, body = %s", rec.Code, rec.Body)
	}

	var count int
	var name, interest, lang string
	var company *string
	err := e.pool.QueryRow(t.Context(),
		`SELECT count(*) OVER (), name, company, interest, lang FROM waitlist_entries WHERE lower(email) = lower($1)`, email,
	).Scan(&count, &name, &company, &interest, &lang)
	if err != nil {
		t.Fatalf("query entry: %v", err)
	}
	if count != 1 || name != "Ada Lovelace" || company == nil || *company != "Analytical" || interest != "all" || lang != "en" {
		t.Errorf("entry = (%d, %q, %v, %q, %q), want one updated row", count, name, company, interest, lang)
	}
}

func TestJoinWaitlistValidation(t *testing.T) {
	e := newSEP24Env(t)
	valid := func() map[string]any {
		return map[string]any{"name": "Ada", "email": "ada@example.com", "interest": "shield"}
	}
	cases := map[string]func(b map[string]any){
		"empty name":    func(b map[string]any) { b["name"] = "  " },
		"long name":     func(b map[string]any) { b["name"] = strings.Repeat("x", 101) },
		"bad email":     func(b map[string]any) { b["email"] = "ada@" },
		"long company":  func(b map[string]any) { b["company"] = strings.Repeat("x", 101) },
		"bad interest":  func(b map[string]any) { b["interest"] = "ramp" },
		"bad lang":      func(b map[string]any) { b["lang"] = "pt" },
		"missing email": func(b map[string]any) { delete(b, "email") },
	}
	for name, mutate := range cases {
		b := valid()
		mutate(b)
		if rec := e.widgetDo(t, http.MethodPost, "/waitlist", "", b); rec.Code != http.StatusBadRequest {
			t.Errorf("%s: status = %d, want 400 (body = %s)", name, rec.Code, rec.Body)
		}
	}
}
