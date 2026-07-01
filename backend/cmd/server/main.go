package main

import (
	"log"

	"espresso-tuner/backend/internal/auth"
	"espresso-tuner/backend/internal/db"
	"espresso-tuner/backend/internal/handlers"
	"github.com/gin-gonic/gin"
)

func main() {
	database, err := db.InitDB("espresso.db")
	if err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}
	defer database.Close()

	h := handlers.NewHandler(database)

	r := gin.Default()

	// CORS configuration for local development
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	api := r.Group("/api")
	
	authGroup := api.Group("/auth")
	{
		authGroup.POST("/register", h.Register)
		authGroup.POST("/login", h.Login)
		authGroup.POST("/verify-email", h.VerifyEmail)
		authGroup.POST("/forgot-password", h.ForgotPassword)
		authGroup.POST("/reset-password", h.ResetPassword)
	}
	
	protected := api.Group("/")
	protected.Use(auth.RequireAuth())
	{
		protected.GET("/beans", h.GetBeans)
		protected.POST("/beans", h.CreateBean)
		protected.GET("/shots", h.GetShots)
		protected.POST("/shots", h.CreateShot)
		protected.GET("/analytics/optimize/:bean_id", h.OptimizeExtraction)
	}

	log.Println("Server starting on :8080")
	r.Run(":8080")
}
