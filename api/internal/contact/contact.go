// Package contact defines a contact-form message and its validation rules.
package contact

import (
	"net/mail"
	"strings"
	"time"
	"unicode/utf8"
)

// Message is a validated contact-form submission.
type Message struct {
	ID        string    `json:"id" bson:"_id,omitempty"`
	Name      string    `json:"name" bson:"name"`
	Email     string    `json:"email" bson:"email"`
	Body      string    `json:"message" bson:"message"`
	IPHash    string    `json:"-" bson:"ip_hash"`
	UserAgent string    `json:"-" bson:"user_agent"`
	CreatedAt time.Time `json:"createdAt" bson:"created_at"`
}

// Input is the JSON payload sent by the website.
type Input struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Message string `json:"message"`
	// Website is a honeypot field: it is hidden from people, so bots fill it in.
	Website string `json:"website"`
}

// FieldErrors maps a field name to a human-readable problem.
type FieldErrors map[string]string

// Limits mirror the client-side checks in web/lib/utils.ts.
const (
	MinName    = 2
	MaxName    = 100
	MaxEmail   = 254
	MinMessage = 10
	MaxMessage = 5000
)

// Normalize trims whitespace and lower-cases the email address.
func (in Input) Normalize() Input {
	return Input{
		Name:    strings.TrimSpace(in.Name),
		Email:   strings.ToLower(strings.TrimSpace(in.Email)),
		Message: strings.TrimSpace(in.Message),
		Website: strings.TrimSpace(in.Website),
	}
}

// IsSpam reports whether the honeypot field was filled in.
func (in Input) IsSpam() bool { return in.Website != "" }

// Validate checks a normalized input and returns nil when it is acceptable.
func (in Input) Validate() FieldErrors {
	errs := FieldErrors{}
	if n := utf8.RuneCountInString(in.Name); n < MinName || n > MaxName {
		errs["name"] = "name must be 2-100 characters"
	}
	if len(in.Email) > MaxEmail || !validEmail(in.Email) {
		errs["email"] = "email address is not valid"
	}
	if n := utf8.RuneCountInString(in.Message); n < MinMessage || n > MaxMessage {
		errs["message"] = "message must be 10-5000 characters"
	}
	if len(errs) == 0 {
		return nil
	}
	return errs
}

func validEmail(s string) bool {
	addr, err := mail.ParseAddress(s)
	if err != nil || addr.Address != s {
		return false
	}
	at := strings.LastIndex(s, "@")
	return at > 0 && strings.Contains(s[at+1:], ".")
}
