<p align="center"><img src="docs/assets/proctora-logo.png" alt="Proctora" width="220"></p>

# Proctora

**A platform to take proper tests of your candidates, set up exactly the way you want.**

Proctora lets you run real, timed, proctored tests for your candidates and see their results. It is fully customizable: add questions
for any subject you want, and choose your own theme (name, logo and colours) from one Settings page.

- **Take proper tests.** Create a session, share a link, and candidates take a timed test in the browser while you monitor it live.
- **Any subject you want.** Coding, SQL, NoSQL, UI debugging, MCQ and drag-and-drop questions out of the box; add your own questions
  and your own subjects (see [Add your own questions](#add-your-own-questions)).
- **Your theme.** Upload a logo and the colours are picked for you, or choose them with a colour picker. Your name, logo and colours
  show everywhere, including the PDF result and the certificate.
- **Clear results.** Candidates see their marks and get a PDF result and a certificate with a verifiable code.

**Version 1.1** · React 19 + Vite · Express 5 · Supabase Postgres · deploys to Vercel + Render

---

## Highlights

- **Three roles.** *Admin* manages users, the question bank view, audit logs and branding. *Proctor* creates sessions, invites candidates and
  monitors live attempts. *Candidate* takes the test and sees only their own marks.
- **Invite links.** One-click or bulk links with readable tester IDs (`PREFIX-T-XXXXXX`), expiry, revoke, reissue and one-time resume links.
- **86 questions, 7 subjects, 3 levels.** Programming (DSA), SQL, NoSQL (MongoDB), Quick Dev (UI debug), AI/ML MCQ, ML Workflow and Cloud
  (AWS / Azure / GCP) drag-and-drop. Partial marking with multiple hidden test cases. Fixed paper for everyone, or a random draw per candidate.
- **Real code editor.** Monaco with Python and JavaScript running in the browser (Pyodide / Web Workers), SQLite (`sql.js`) for SQL and
  `mingo` for MongoDB-style queries. Nothing runs on your server.
- **Proctoring signals.** Tab switch, window blur, fullscreen exit, copy / paste and dev-tools events are logged. Candidates get a limited number
  of exits before auto-submit. Proctors can add time or terminate an attempt live.
- **Results.** Candidates get marks, a result PDF and a certificate with a verifiable code and a public verify page.
- **White-label branding.** App name, short name, issuer name, certificate title, logo and a three-colour theme, stored in the database.
  Upload a logo and the theme is suggested automatically. Applies to every page, PDFs, certificates, tester IDs and reset e-mails.
  The default look (navy, ocean blue and cyan) is picked from the Proctora logo.
- **Sealed answers.** Hidden tests and MCQ answers ship encrypted in the frontend bundle; keys are released by the API only to authorised users.
- **Operations.** Audit log, rate limiting, helmet / CORS hardening, forgot-password for proctors (admin-assisted or Resend e-mail),
  capacity limits per session and a load-test script.

## Architecture

```
Candidate / Proctor / Admin browser (React + Vite, Vercel)
   │   question bank (encrypted), code runners, marking
   ▼
Express API (Render) ──► Supabase Postgres
   users · sessions · invites · attempts · marks · timings · events · audit · app_settings
```

Questions live in code (`question-bank/`) and are built into both the frontend bank and the backend catalog. The database stores users,
sessions, attempts, scores, proctoring events, audit trail and branding.

## Repository layout

| Path | What it is |
|---|---|
| `frontend/` | React + Vite app (Monaco, Pyodide, sql.js, mingo, jsPDF) |
| `backend/` | Express API, SQL schema, migration / seed scripts, integration tests |
| `question-bank/` | Source of truth for all questions; builds the frontend bank and backend catalog |
| `docs/` | Architecture, deployment, capacity, question bank, interactive types, branding |
| `extra/` | User guide (Markdown) and walkthrough video |
| `legacy/` | The original single-page prototype |
| `render.yaml`, `vercel.json` | Deployment blueprints |

## Quick start

**Requirements:** Node.js 20+, a Supabase (or any PostgreSQL) database.

```bash
# 1. install
npm --prefix backend install
npm --prefix frontend install

# 2. configure the API
cp backend/.env.example backend/.env     # then fill in the values (see below)

# 3. create tables and the first admin user
npm run migrate
npm run seed

# 4. run (two terminals)
npm run dev:backend                      # API      http://localhost:4000
npm run dev:frontend                     # web app  http://localhost:5173
```

Sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `backend/.env`, then open **Settings** to brand the app.

### Configuration (`backend/.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string (Supabase: Transaction pooler URI) |
| `JWT_SECRET` | Long random string used to sign sessions |
| `CORS_ORIGIN` | Allowed frontend origin(s), comma separated |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin account created by `npm run seed` |
| `BANK_MASTER_KEY` | 64 hex characters; encrypts hidden tests and MCQ answers |
| `MAX_CANDIDATES_PER_SESSION`, `PG_POOL_MAX` | Capacity tuning |
| `EMAIL_PROVIDER`, `RESEND_API_KEY`, `EMAIL_FROM`, `APP_URL` | Optional password-reset e-mails (otherwise admin-assisted) |

Frontend: `VITE_API_URL` (default `http://localhost:4000`). Never commit `.env` files; they are git-ignored.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev:backend` / `npm run dev:frontend` | Start the API / the web app |
| `npm run migrate` | Create or update tables (idempotent) |
| `npm run seed` | Create the first admin user |
| `npm run build-bank` / `npm run validate-bank` | Rebuild / validate the question bank |
| `npm run test:branding` | API test for branding (needs a database) |
| `npm run test:theme` / `npm run check:theme` | Theme engine tests / no hard-coded brand colours in CSS |
| `npm --prefix backend run test:bulk` | Bulk-invite integration test (needs the API running) |
| `npm --prefix backend run loadtest` | Load test |
| `npm --prefix backend run reset-admin-password` | Admin password recovery |
| `npm --prefix frontend run build` | Production build |

## Add your own questions

Questions live in code (`question-bank/`), not in the database, so you can add questions for any subject you want and a new
subject is just a new group of questions.

```bash
cd question-bank
npm install
# 1. add your questions (see question-bank/README.md for the format of each question type)
npm run validate      # every reference solution must pass its tests
npm run build-bank    # rebuilds the frontend bank and the backend catalog (needs BANK_MASTER_KEY)
```

Then deploy the backend and the frontend together. New subjects must be granted to proctors once
(`npm --prefix backend run grant-new-subjects -- --apply`, or tick them on the Users page). Answers and hidden tests are encrypted
in the bank. Full details: [question-bank/README.md](question-bank/README.md), [docs/QUESTION_BANK.md](docs/QUESTION_BANK.md).

## Choose your theme

Admin → **Settings**: names, logo (PNG / JPG / WebP, stored in the database), three colour pickers, presets, live preview, and
*Reset to defaults*. One deployment uses one theme. Details and developer rules: [docs/BRANDING.md](docs/BRANDING.md).

## Deployment

Supabase (database) → Render (API) → Vercel (frontend) → set `CORS_ORIGIN` on the API. Release the backend first, then the frontend.
Step by step: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Branch flow: `dev` → `itg` → `prod`. Commit messages start with the date as `dd-mm-yyyy`.

## Security notes

- Secrets live only in `backend/.env` / the host's environment settings; they are never committed.
- Passwords are hashed, reset links are single-use and hashed, and password changes sign out older sessions.
- Marking runs in the candidate's browser and answers are encrypted at rest in the bundle. This suits hiring drives with a proctor present;
  for high-stakes use, move marking to the server (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)).
- Branding logos are re-encoded to PNG in the browser and re-validated on the server. SVG is refused.

## Documentation

- [CHANGELOG.md](CHANGELOG.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) · [docs/CAPACITY.md](docs/CAPACITY.md)
- [docs/QUESTION_BANK.md](docs/QUESTION_BANK.md) · [docs/INTERACTIVE_TYPES.md](docs/INTERACTIVE_TYPES.md) · [docs/BRANDING.md](docs/BRANDING.md)
- [extra/Proctora_Admin_Proctor_Candidate_Guide.md](extra/Proctora_Admin_Proctor_Candidate_Guide.md)

## Roadmap

Server-side marking, forced password change on first login and 2FA, additional execution languages, multiple themes per deployment.

## License

Proprietary. All rights reserved unless a licence file says otherwise.
