Espresso Dial-In Engine & Extraction Optimizer: Project BlueprintThis document contains the comprehensive project scope, system architecture, database design, and dedicated configuration instructions for your Google Antigravity workspace to build an OS-agnostic, mobile-friendly espresso dial-in companion.1. Project Scope & User ExperienceThe Espresso Dial-In Engine & Extraction Optimizer is a lightweight, mobile-responsive web application designed to reside on a tablet or phone right at your espresso bar. It tracks physical coffee assets, manages recipes, records extraction statistics, and acts as a localized analytical assistant.Key FeaturesGoogle OAuth2 Authentication: Secure, cross-device logging so you can dial in on your desktop and log shots seamlessly on your phone.Digital Bean Cellar: Complete tracking of coffee bean inventory, roast profiles, processing methods, and freshness window calculations.Precision Extraction Logging: Precision inputs for critical brewing variables:Input dry mass: $m_{\text{dose}}$ (grams, precision to $\pm 0.1\text{g}$)Target liquid yield: $m_{\text{yield}}$ (grams, precision to $\pm 0.1\text{g}$)Brew ratio: $R = \frac{m_{\text{yield}}}{m_{\text{dose}}}$Target temperature: $T_{\text{brew}}$ ($^{\circ}\text{C}$)Pre-infusion duration: $t_{\text{pre}}$ (seconds)Total extraction duration: $t_{\text{shot}}$ (seconds)Workflow configuration tags (e.g., Puck Screen, WDT, Bottomless Portafilter, Paper Filter)Sensory Profile Tracking: Multi-variable qualitative tasting scores on an integer scale of $[1, 5]$ mapping Sourness, Bitterness, Sweetness, Body, and Balance.Autonomous AI Extraction Coach: Integrating an agent loop that parses under-extracted or over-extracted logs, refers to classic extraction theory, and generates diagnostic target recommendations.2. System ArchitectureThe application uses an decoupled, type-safe stack optimized for low-latency sandboxed runtimes.+-------------------------------------------------------+
|                 Mobile & Desktop Web                  |
|          Next.js 15 (App Router, TailwindCSS)         |
|              Auth.js (Google Provider Auth)           |
+---------------------------+---------------------------+
                            |
                            | JSON API / REST
                            v
+---------------------------+---------------------------+
|                        Go API                         |
|           Fiber/Gin Routing + JWT Validation          |
+-------------+---------------------------+-------------+
              |                           |
              | SQL Queries               | Read/Write Logs
              v                           v
+-------------+-------------+ +-----------+-------------+
|    Local SQLite Engine    | |  Antigravity Sub-Agent  |
|       (CGO-Free Driver)   | |  (.agent/skills/...)    |
+---------------------------+ +-------------------------+
3. SQLite Relational Database SchemaBelow is the database schema mapping physical beans to individual extractions.-- Core User Provisioning
CREATE TABLE users (
    id TEXT PRIMARY KEY, -- UUID
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Coffee Inventory Cellar
CREATE TABLE beans (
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
CREATE TABLE shots (
    id TEXT PRIMARY KEY, -- UUID
    bean_id TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    grinder_setting TEXT NOT NULL, -- Supports click counts or step indices (e.g., "14.5 clicks", "2A")
    dose_grams REAL NOT NULL,      -- m_dose
    yield_grams REAL NOT NULL,     -- m_yield
    brew_temp_c REAL,              -- T_brew
    preinfusion_seconds INTEGER,   -- t_pre
    total_seconds INTEGER NOT NULL, -- t_shot
    puck_prep_flags TEXT,          -- JSON-serialized array of tags (e.g., "['WDT', 'Puck Screen']")
    sourness INTEGER CHECK(sourness BETWEEN 1 AND 5),
    bitterness INTEGER CHECK(bitterness BETWEEN 1 AND 5),
    sweetness INTEGER CHECK(sweetness BETWEEN 1 AND 5),
    body INTEGER CHECK(body BETWEEN 1 AND 5),
    balance INTEGER CHECK(balance BETWEEN 1 AND 5),
    tasting_notes TEXT,
    FOREIGN KEY (bean_id) REFERENCES beans(id) ON DELETE CASCADE
);
4. Antigravity Agent Instructions (instructions.md)Save the following block as instructions.md in your project workspace directory to guide the Antigravity agent during execution.# Antigravity Task Directive: Espresso Dial-In Engine

You are an autonomous senior full-stack engineer and workspace architect. Your task is to fully design, program, test, and containerize the "Espresso Dial-In Engine & Extraction Optimizer" inside your Linux sandbox container.

## 1. System Design & Directives
- **Engine Framework:** Golang 1.22+ using clean handler-service layouts.
- **Frontend Framework:** Next.js 15 (TypeScript, TailwindCSS, App Router).
- **Database Layer:** Pure SQLite via CGO-free drivers (`modernc.org/sqlite`).
- **Auth Scheme:** Google OAuth2 validated via client-side Auth.js passing secure tokens to backend middleware.

## 2. Directory Structure Setup
You are responsible for scaffolding, populating, and compiling this structural layout:

```text
.
├── .agent/
│   └── skills/
│       └── espresso-theory.md      # Extraction diagnostic and advisory rules
├── backend/
│   ├── cmd/
│   │   └── server/
│   │       └── main.go             # Main application entry point
│   ├── internal/
│   │   ├── auth/                   # JWT & OAuth assertion parsers
│   │   ├── db/                     # Migrations & database connections
│   │   ├── models/                 # Bean, Shot, User type definitions
│   │   └── handlers/               # REST API Endpoints
│   ├── go.mod
│   └── go.sum
├── frontend/
│   ├── src/
│   │   ├── app/                    # Next.js pages, layouts, and routing
│   │   ├── components/             # Input sliders, dial-in forms, analytics panels
│   │   └── lib/                    # API client configurations and types
│   ├── package.json
│   └── tailwind.config.js
├── docker-compose.yml
└── instructions.md                 # Sandbox instructions
```

## 3. Agent Extraction Diagnostics (`.agent/skills/espresso-theory.md`)
You must write a diagnostic engine config file inside `.agent/skills/espresso-theory.md`. Ensure that your code-level parsing endpoints reference these rules:

- **Condition (Under-extraction):** If Sensory Balance score is $< 3$ and Sourness score is $\ge 4$:
  * **Diagnostic:** Acidic, sour extraction indicates insufficient yield or too coarse a grind setting.
  * **Action:** Recommend tightening grind size by $1 \text{ click}$, increasing water temperature $T_{\text{brew}}$ by $1 \text{ }^{\circ}\text{C}$, or shifting the target ratio $R$ slightly higher (e.g., from $1:2.0$ to $1:2.1$).
- **Condition (Over-extraction):** If Sensory Balance score is $< 3$ and Bitterness score is $\ge 4$:
  * **Diagnostic:** Dry, astringent, bitter extraction indicates excessive contact time or over-extraction.
  * **Action:** Recommend coarsening grind size by $1 \text{ click}$, lowering water temperature $T_{\text{brew}}$ by $1 \text{ }^{\circ}\text{C}$, or reducing the target ratio $R$ to limit contact time.
- **Condition (Channelling / Uneven Flow):** If total extraction duration $t_{\text{shot}} < 20 \text{ seconds}$ and sourness is high:
  * **Diagnostic:** High-pressure micro-channel formation through the coffee bed.
  * **Action:** Check WDT application, verify tamping level, and recommend deploying a physical puck screen to distribute water pressure evenly across the surface.

## 4. Phased Implementation Goals

### Phase 1: Go Server & DB Layer
1. Configure SQLite schemas, table structures, and sample migration scripts.
2. Initialize models and write CRUD handlers for `/api/beans` and `/api/shots`.
3. Add authentication validation hooks to intercept secure requests.

### Phase 2: Next.js Frontend Development
1. Build clean, responsive form pages optimizing input entries on touch devices (such as increment/decrement buttons next to numeric entry fields).
2. Wire up NextAuth handlers to enable sign-in.
3. Build the sensory analysis radar/bar visualizations to inspect shot history over time.

### Phase 3: Analytical Diagnostics
1. Set up the dynamic diagnostic routing path `/api/analytics/optimize/:bean_id`.
2. Ensure this endpoint aggregates the last $3$ to $5$ logged shots, calculates statistical variance across the inputs, and outputs a structured feedback array using the rules defined in `.agent/skills/espresso-theory.md`.

## 5. Verification Standard
- The frontend must run zero-warning TypeScript builds.
- The Go backend must successfully build using `go build -o server ./cmd/server/...` inside the sandbox.
- All routing endpoints must handle and validate mock test payloads correctly.
