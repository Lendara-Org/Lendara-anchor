package handlers

import (
	"context"
	"net/mail"
	"strings"

	"github.com/Lendara-Org/Lendara-anchor/apps/api/internal/api"
	"github.com/Lendara-Org/Lendara-anchor/apps/api/internal/waitlist"
)

const (
	maxWaitlistText  = 100
	maxWaitlistEmail = 254
)

// JoinWaitlist stores a contact from the landing's waitlist form. It answers
// 204 whether the email was new or not.
func (h *Handlers) JoinWaitlist(ctx context.Context, req api.JoinWaitlistRequestObject) (api.JoinWaitlistResponseObject, error) {
	badRequest := func(msg string) (api.JoinWaitlistResponseObject, error) {
		return api.JoinWaitlist400JSONResponse{BadRequestJSONResponse: api.BadRequestJSONResponse{Error: msg}}, nil
	}
	if req.Body == nil {
		return badRequest("request body is required")
	}
	body := *req.Body

	name := strings.TrimSpace(body.Name)
	if name == "" || len([]rune(name)) > maxWaitlistText {
		return badRequest("name must be 1 to 100 characters")
	}
	email := strings.TrimSpace(string(body.Email))
	if addr, err := mail.ParseAddress(email); err != nil || addr.Address != email || len(email) > maxWaitlistEmail {
		return badRequest("email must be a valid address")
	}
	var company *string
	if body.Company != nil {
		if c := strings.TrimSpace(*body.Company); c != "" {
			if len([]rune(c)) > maxWaitlistText {
				return badRequest("company must be at most 100 characters")
			}
			company = &c
		}
	}
	if !body.Interest.Valid() {
		return badRequest("interest must be anchor, shield, tokenization or all")
	}
	lang := api.En
	if body.Lang != nil {
		if !body.Lang.Valid() {
			return badRequest("lang must be es or en")
		}
		lang = *body.Lang
	}

	err := h.waitlist.Join(ctx, waitlist.Entry{
		Name:     name,
		Email:    email,
		Company:  company,
		Interest: string(body.Interest),
		Lang:     string(lang),
	})
	if err != nil {
		return nil, err
	}
	return api.JoinWaitlist204Response{}, nil
}
