package services

import (
	"bytes"
	"fmt"
	"net/smtp"
	"os"
)

type EmailService struct {
	Host string
	Port string
	User string
	Pass string
	From string
}

func NewEmailService() *EmailService {
	host := os.Getenv("SMTP_HOST")
	port := os.Getenv("SMTP_PORT")
	user := os.Getenv("SMTP_USER")
	pass := os.Getenv("SMTP_PASS")
	
	if port == "" {
		port = "2525"
	}

	return &EmailService{
		Host: host,
		Port: port,
		User: user,
		Pass: pass,
		From: "noreply@espressotuner.local",
	}
}

func (s *EmailService) SendVerificationEmail(toEmail, token string) error {
	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	verifyLink := fmt.Sprintf("%s/verify-email?token=%s", frontendURL, token)
	subject := "Verify your Espresso Tuner Account"
	
	body := fmt.Sprintf(`
		<h2>Welcome to Espresso Tuner!</h2>
		<p>Please verify your email address by clicking the link below:</p>
		<p><a href="%s">Verify Email</a></p>
		<p>Or paste this link into your browser: %s</p>
	`, verifyLink, verifyLink)

	return s.sendMail(toEmail, subject, body)
}

func (s *EmailService) SendPasswordResetEmail(toEmail, token string) error {
	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	resetLink := fmt.Sprintf("%s/reset-password?token=%s", frontendURL, token)
	subject := "Reset your Espresso Tuner Password"
	
	body := fmt.Sprintf(`
		<h2>Password Reset Request</h2>
		<p>You requested a password reset. Click the link below to set a new password:</p>
		<p><a href="%s">Reset Password</a></p>
		<p>Or paste this link into your browser: %s</p>
		<p>If you did not request this, please ignore this email.</p>
	`, resetLink, resetLink)

	return s.sendMail(toEmail, subject, body)
}

func (s *EmailService) sendMail(to, subject, htmlBody string) error {
	if s.Host == "" || s.User == "" || s.Pass == "" {
		// Log to console if not configured
		fmt.Printf("--- MOCK EMAIL TO: %s ---\nSUBJECT: %s\nBODY: %s\n-----------------------\n", to, subject, htmlBody)
		return nil
	}

	auth := smtp.PlainAuth("", s.User, s.Pass, s.Host)
	
	var body bytes.Buffer
	body.Write([]byte(fmt.Sprintf("To: %s\r\n", to)))
	body.Write([]byte(fmt.Sprintf("From: %s\r\n", s.From)))
	body.Write([]byte(fmt.Sprintf("Subject: %s\r\n", subject)))
	body.Write([]byte("MIME-version: 1.0;\r\n"))
	body.Write([]byte("Content-Type: text/html; charset=\"UTF-8\";\r\n\r\n"))
	body.Write([]byte(htmlBody))

	addr := fmt.Sprintf("%s:%s", s.Host, s.Port)
	return smtp.SendMail(addr, auth, s.From, []string{to}, body.Bytes())
}
