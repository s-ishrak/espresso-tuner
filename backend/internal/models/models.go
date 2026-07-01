package models

import "time"

type User struct {
	ID           string    `json:"id"`
	Email        string    `json:"email"`
	Name         string    `json:"name"`
	PasswordHash string    `json:"-"`
	IsVerified   bool      `json:"is_verified"`
	CreatedAt    time.Time `json:"created_at"`
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

type RegisterRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Name     string `json:"name" binding:"required"`
	Password string `json:"password" binding:"required,min=6"`
}

type ForgotPasswordRequest struct {
	Email string `json:"email" binding:"required,email"`
}

type ResetPasswordRequest struct {
	Token    string `json:"token" binding:"required"`
	Password string `json:"password" binding:"required,min=6"`
}

type VerifyEmailRequest struct {
	Token string `json:"token" binding:"required"`
}

type Bean struct {
	ID          string    `json:"id"`
	UserID      string    `json:"user_id"`
	Roaster     string    `json:"roaster"`
	Name        string    `json:"name"`
	RoastDate   string    `json:"roast_date"` // YYYY-MM-DD
	RoastLevel  string    `json:"roast_level"`
	Processing  string    `json:"processing"`
	Notes       string    `json:"notes,omitempty"`
	IsArchived  bool      `json:"is_archived"`
}

type Shot struct {
	ID                 string    `json:"id"`
	BeanID             string    `json:"bean_id"`
	Timestamp          time.Time `json:"timestamp"`
	GrinderSetting     string    `json:"grinder_setting"`
	DoseGrams          float64   `json:"dose_grams"`
	YieldGrams         float64   `json:"yield_grams"`
	BrewTempC          *float64  `json:"brew_temp_c,omitempty"`
	PreinfusionSeconds *int      `json:"preinfusion_seconds,omitempty"`
	TotalSeconds       int       `json:"total_seconds"`
	PuckPrepFlags      string    `json:"puck_prep_flags,omitempty"` // JSON array string e.g. "[\"WDT\", \"Puck Screen\"]"
	Sourness           *int      `json:"sourness,omitempty"`
	Bitterness         *int      `json:"bitterness,omitempty"`
	Sweetness          *int      `json:"sweetness,omitempty"`
	Body               *int      `json:"body,omitempty"`
	Balance            *int      `json:"balance,omitempty"`
	TastingNotes       string    `json:"tasting_notes,omitempty"`
}
