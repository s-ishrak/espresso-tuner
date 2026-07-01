package handlers

import (
	"database/sql"
	"net/http"

	"espresso-tuner/backend/internal/models"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

type Handler struct {
	DB *sql.DB
}

func NewHandler(db *sql.DB) *Handler {
	return &Handler{DB: db}
}

func (h *Handler) GetBeans(c *gin.Context) {
	userID := c.GetString("userID")
	
	rows, err := h.DB.Query("SELECT id, user_id, roaster, name, roast_date, roast_level, processing, notes, is_archived FROM beans WHERE user_id = ?", userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	var beans []models.Bean
	for rows.Next() {
		var b models.Bean
		var notes sql.NullString
		if err := rows.Scan(&b.ID, &b.UserID, &b.Roaster, &b.Name, &b.RoastDate, &b.RoastLevel, &b.Processing, &notes, &b.IsArchived); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		if notes.Valid {
			b.Notes = notes.String
		}
		beans = append(beans, b)
	}

	c.JSON(http.StatusOK, beans)
}

func (h *Handler) CreateBean(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		userID = "mock-user-id" 
	}

	var b models.Bean
	if err := c.ShouldBindJSON(&b); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	b.ID = uuid.New().String()
	b.UserID = userID

	_, err := h.DB.Exec(`INSERT INTO beans (id, user_id, roaster, name, roast_date, roast_level, processing, notes, is_archived) 
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		b.ID, b.UserID, b.Roaster, b.Name, b.RoastDate, b.RoastLevel, b.Processing, b.Notes, b.IsArchived)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, b)
}

func (h *Handler) GetShots(c *gin.Context) {
	beanID := c.Query("bean_id")
	
	query := "SELECT id, bean_id, timestamp, grinder_setting, dose_grams, yield_grams, brew_temp_c, preinfusion_seconds, total_seconds, puck_prep_flags, sourness, bitterness, sweetness, body, balance, tasting_notes FROM shots"
	var rows *sql.Rows
	var err error

	if beanID != "" {
		query += " WHERE bean_id = ? ORDER BY timestamp DESC"
		rows, err = h.DB.Query(query, beanID)
	} else {
		query += " ORDER BY timestamp DESC"
		rows, err = h.DB.Query(query)
	}

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	var shots []models.Shot
	for rows.Next() {
		var s models.Shot
		var temp, preinfusion sql.NullFloat64
		var flags, notes sql.NullString
		var sourness, bitterness, sweetness, body, balance sql.NullInt64

		err := rows.Scan(
			&s.ID, &s.BeanID, &s.Timestamp, &s.GrinderSetting, &s.DoseGrams, &s.YieldGrams,
			&temp, &preinfusion, &s.TotalSeconds, &flags,
			&sourness, &bitterness, &sweetness, &body, &balance, &notes,
		)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		if temp.Valid {
			v := temp.Float64
			s.BrewTempC = &v
		}
		if preinfusion.Valid {
			v := int(preinfusion.Float64)
			s.PreinfusionSeconds = &v
		}
		if flags.Valid {
			s.PuckPrepFlags = flags.String
		}
		if sourness.Valid {
			v := int(sourness.Int64)
			s.Sourness = &v
		}
		if bitterness.Valid {
			v := int(bitterness.Int64)
			s.Bitterness = &v
		}
		if sweetness.Valid {
			v := int(sweetness.Int64)
			s.Sweetness = &v
		}
		if body.Valid {
			v := int(body.Int64)
			s.Body = &v
		}
		if balance.Valid {
			v := int(balance.Int64)
			s.Balance = &v
		}
		if notes.Valid {
			s.TastingNotes = notes.String
		}

		shots = append(shots, s)
	}

	c.JSON(http.StatusOK, shots)
}

func (h *Handler) CreateShot(c *gin.Context) {
	var s models.Shot
	if err := c.ShouldBindJSON(&s); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	s.ID = uuid.New().String()

	_, err := h.DB.Exec(`INSERT INTO shots (id, bean_id, grinder_setting, dose_grams, yield_grams, brew_temp_c, preinfusion_seconds, total_seconds, puck_prep_flags, sourness, bitterness, sweetness, body, balance, tasting_notes) 
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		s.ID, s.BeanID, s.GrinderSetting, s.DoseGrams, s.YieldGrams, 
		s.BrewTempC, s.PreinfusionSeconds, s.TotalSeconds, s.PuckPrepFlags,
		s.Sourness, s.Bitterness, s.Sweetness, s.Body, s.Balance, s.TastingNotes)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, s)
}
