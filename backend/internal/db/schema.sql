-- Core User Provisioning
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, -- UUID
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Email Verification and Password Reset Tokens
CREATE TABLE IF NOT EXISTS verification_tokens (
    id TEXT PRIMARY KEY, -- UUID
    user_id TEXT NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id TEXT PRIMARY KEY, -- UUID
    user_id TEXT NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Coffee Inventory Cellar
CREATE TABLE IF NOT EXISTS beans (
    id TEXT PRIMARY KEY, -- UUID
    user_id TEXT NOT NULL,
    roaster TEXT NOT NULL,
    name TEXT NOT NULL,
    roast_date DATE NOT NULL,
    roast_level TEXT CHECK(roast_level IN ('Light', 'Medium-Light', 'Medium', 'Medium-Dark', 'Dark')),
    processing TEXT NOT NULL, -- e.g., "Washed", "Natural", "Honey", "Anaerobic"
    notes TEXT,
    is_archived BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Precision Extraction Registry
CREATE TABLE IF NOT EXISTS shots (
    id TEXT PRIMARY KEY, -- UUID
    bean_id TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    grinder_setting TEXT NOT NULL,
    dose_grams REAL NOT NULL,
    yield_grams REAL NOT NULL,
    brew_temp_c REAL,
    preinfusion_seconds INTEGER,
    total_seconds INTEGER NOT NULL,
    puck_prep_flags TEXT,
    sourness INTEGER CHECK(sourness BETWEEN 1 AND 5),
    bitterness INTEGER CHECK(bitterness BETWEEN 1 AND 5),
    sweetness INTEGER CHECK(sweetness BETWEEN 1 AND 5),
    body INTEGER CHECK(body BETWEEN 1 AND 5),
    balance INTEGER CHECK(balance BETWEEN 1 AND 5),
    tasting_notes TEXT,
    FOREIGN KEY (bean_id) REFERENCES beans(id) ON DELETE CASCADE
);
