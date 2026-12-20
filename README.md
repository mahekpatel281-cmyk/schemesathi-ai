# SchemeSathi AI

**Tagline:** *Find the schemes you deserve, in your language.*

SchemeSathi AI is a full-stack digital public-service platform that helps Indian citizens discover Central and State government welfare schemes in **English, Hindi, and Marathi**, check eligibility transparently against stored scheme rules, track required documents, ask questions via a multilingual assistant (with a working database-connected rule-based fallback), and check suspicious messages for scam indicators.

---

## Features

- **Landing Page:** Responsive civic-tech design with navy, white, light-blue, purple, and cyan palette, beneficiary categories (all 8 target groups), how it works, key features, and scam awareness callout.
- **Authentication & Security:** Email/password registration and login, `bcrypt` password hashing, JWT auth (Bearer + `HttpOnly` cookie), `helmet` headers, rate limiting, protected dashboard/profile routes, and role-based admin access control.
- **User Dashboard & Profile:** Save minimal non-sensitive profile data (name, age/DOB, gender, state, district, annual income, occupation, education, optional social category/disability/marital status). View recommended schemes, saved bookmarks, recently viewed schemes, and profile completion.
- **Scheme Discovery:** Real backend search & filters (keyword, state, category, beneficiary type, Central/State level, verification status), plus **browser-based voice search** (EN/HI/MR with clean fallback message).
- **Verified & Sample Scheme Transparency:** 11 verified official Central/State government schemes (with authentic `.gov.in` / `.nic.in` links) and 2 clearly labeled `sample_unverified` records for rule testing.
- **AI Eligibility Checker:** Deterministic rule-based comparison returning `Likely eligible`, `Additional verification required`, or `Likely not eligible`, with per-rule explanations, missing fields, required documents, and an explicit disclaimer that final approval rests with the government authority.
- **Multilingual AI Assistant:** Chat interface in EN/HI/MR with voice input, suggested questions, persisted DB history for signed-in users, and transparent mode indicator. **No paid API key is mandatory** — automatically uses a database-connected rule-based assistant when no `OPENAI_API_KEY` or `GEMINI_API_KEY` is configured on the backend.
- **Document Checklists & Application Guidance:** Interactive per-scheme checklists synced to the database, step-by-step instructions, official portal buttons, warnings, and verified helplines.
- **Scam Awareness Center:** Safety guidelines + interactive rule-based message analyzer detecting OTP/password requests, upfront UPI/fee demands, urgency tactics, and suspicious non-`.gov.in` domains.
- **Admin Console (`/admin`):** Protected CRUD management for schemes, eligibility criteria, verification statuses, publish toggles, platform stats, and registered users list.
- **Accessibility:** Adjustable text size, high-contrast mode, text-to-speech reader bar, keyboard navigation, ARIA labels, and mobile-responsive drawer.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend:** Node.js, Express.js, Zod validation, JWT, bcryptjs, Helmet, CORS
- **Database:** Prisma ORM with **SQLite** by default (`server/prisma/dev.db`) for zero-daemon local setup — ready to switch to **PostgreSQL** (`server/prisma/schema.postgresql.prisma`)

---

## Project Structure

```
schemesathi-ai-app/
├── src/                  # React + Vite frontend
│   ├── components/       # Layout, auth guard, scheme cards, accessibility bar
│   ├── context/          # AppContext (i18n/a11y) & AuthContext (API session)
│   ├── data/             # Categories, Indian states & districts
│   ├── lib/              # Voice recognition helper
│   ├── pages/            # All pages (Home, Auth, Dashboard, Schemes, Checker, Assistant, Checklist, Scam Alert, Admin)
│   ├── services/api.ts   # Typed REST API client
│   └── types/            # TypeScript interfaces
├── server/               # Node.js + Express backend
│   ├── prisma/
│   │   ├── schema.prisma            # Active Prisma schema (SQLite)
│   │   ├── schema.postgresql.prisma # Production PostgreSQL reference schema
│   │   ├── seedData.js              # 11 verified + 2 sample schemes (EN/HI/MR)
│   │   └── seed.js                  # Idempotent database seed script
│   └── src/
│       ├── config/env.js            # Environment loader
│       ├── db/prisma.js             # Prisma client singleton
│       ├── middleware/auth.js       # JWT & RBAC guards
│       ├── routes/                  # auth, profile, schemes, eligibility, userData, assistant, scam, admin
│       ├── services/                # eligibilityEngine, aiAssistant, scamAnalyzer
│       └── index.js                 # Express server entry
├── .env.example          # Frontend environment template
└── server/.env.example   # Backend environment template
```

---

## Local Setup Instructions

### Prerequisites
- Node.js 18+ (tested with Node.js 26)
- npm 9+ *(Note: On Windows PowerShell if execution policy blocks `npm`, use `npm.cmd` and `npx.cmd`.)*

### 1. Backend Setup (API + Database)

```bash
cd server
npm install

# Create backend environment file
copy .env.example .env      # Windows
# cp .env.example .env      # macOS/Linux

# Generate Prisma client, push schema, and seed schemes + demo users
npm run db:setup

# Start the API server (runs on http://localhost:5000)
npm start
```

### 2. Frontend Setup

Open a second terminal in the project root (`schemesathi-ai-app/`):

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Vite proxies `/api/*` requests directly to `http://localhost:5000`.

### 3. Production Build Check

```bash
npm run build
```

---

## Demo Accounts (Seeded Automatically)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Citizen (User)** | `citizen@schemesathi.local` | `Citizen@12345` |
| **Administrator** | `admin@schemesathi.local` | `Admin@12345` |

> **Security Note:** Change default seed credentials and set a strong `JWT_SECRET` in `server/.env` before deploying publicly.

---

## Switching to PostgreSQL

1. Copy `server/prisma/schema.postgresql.prisma` over `server/prisma/schema.prisma`.
2. Update `DATABASE_URL` in `server/.env`:
   ```env
   DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/schemesathi?schema=public"
   ```
3. Run:
   ```bash
   cd server
   npm run db:generate
   npx prisma migrate dev --name init
   npm run db:seed
   ```

---

## Optional External AI Provider Configuration

The app works **100% free without any API key** using its rule-based assistant connected to the live database. To optionally enable an LLM on the backend ONLY (never in frontend `.env`):

```env
# In server/.env
AI_PROVIDER=auto            # auto | openai | gemini | rule_based
OPENAI_API_KEY=sk-...       # optional
GEMINI_API_KEY=AIza...      # optional
```

Restart the backend server. The AI Assistant page automatically displays whether it is using `Rule-Based Database Assistant` or an external AI provider.

---

## Important Disclaimer

SchemeSathi AI provides transparent preliminary guidance based on stored scheme rules. It does **not** guarantee government approval. Final eligibility, benefit amounts, and application deadlines are determined solely by the relevant government authority on official `.gov.in` / `.nic.in` portals.
