# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Juntos na Meta** is a full-stack goal-tracking web app with PDF customization and Stripe payment integration.

- **Backend**: Node.js + Express 5 + TypeScript (Clean Architecture)
- **Frontend**: React 19 + Vite + Tailwind CSS 4 + Shadcn/Radix UI
- **Database**: MySQL 8 via Prisma ORM
- **Infra**: Docker Compose (backend on 3000, frontend on 80 via Nginx, MySQL on 3306)

## Commands

### Backend (`/backend`)
```bash
npm run dev          # Development with ts-node
npm run build        # Compile TypeScript → ./dist
npm start            # Run compiled dist/main.js
npm run start:prod   # Run Prisma migrations then start (used in Docker)
npm test             # Jest test suite
```

### Frontend (`/frontend`)
```bash
npm run dev     # Vite dev server
npm run build   # tsc -b && vite build
npm run lint    # ESLint
npm run preview # Preview production build
```

### Docker (full stack)
```bash
docker-compose up    # Start all services
docker-compose down  # Stop all services
```

## Architecture

### Backend — Clean Architecture

```
backend/src/
├── domain/           # Entities and business rules (goal, order, payment, pdfConfiguration, user)
├── infra/
│   ├── api/express/  # Express server, routes, middleware
│   └── repositories/ # Prisma-based DB access
├── usecases/         # Application services (auth, goal, pdfConfiguration, user)
├── package/          # Shared config (Prisma client, assets)
└── main.ts           # Bootstrap
```

- **Auth**: JWT stored in cookies; `authMiddleware` protects routes.
- **PDF generation**: Puppeteer + Handlebars templates; requires Chromium (pre-installed in Docker image at `/usr/bin/chromium`).
- **Payments**: Stripe webhooks confirm orders; webhook secret validated on every event.
- **Email**: Nodemailer via Gmail SMTP.

### Frontend — Feature-organized

```
frontend/src/
├── pages/      # Route-level components (auth, dashboard, goals, payment, user)
├── components/ # Reusable UI (auth, goal, pdf, ui/Shadcn, route guards)
├── hooks/      # Custom hooks per domain (auth, goal, pdf, user)
├── services/   # API clients + Zod validation schemas
├── types/      # Shared TypeScript types
└── utils/      # Utility functions
```

- Data fetching via **TanStack React Query**.
- Forms via **React Hook Form** + **Zod** validation.
- Path alias `@/*` maps to `src/*`.

### Key Data Flow

1. User creates a Goal → GoalProgress (1:1) tracks accumulated savings.
2. GoalTransactions log each deposit/withdrawal.
3. PdfConfiguration stores per-goal PDF customization (theme, layout, gamification).
4. Orders/OrderItems + Stripe handle payments for premium PDF features.

## Environment Variables

Copy `backend/.env.example` (or create `backend/.env`) with:

| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL connection string |
| `JWT_SECRET` | Token signing key |
| `JWT_EXPIRATION` | e.g. `24h` |
| `STRIPE_SECRET_KEY` | Stripe test/live key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` | Gmail SMTP |
| `PUPPETEER_EXECUTABLE_PATH` | `/usr/bin/chromium` in Docker |
| `ALLOWED_ORIGINS` | CORS whitelist |

Root `.env` holds Docker Compose DB credentials (`MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, etc.).

## Before Every Commit

Run this check before staging or committing anything:

```bash
git diff --cached --name-only    # review staged files
git status                       # check for unintentionally tracked files
```

Files that must **never** be committed:
- `.env`, `.env.*`, `*.env` — any environment file with real credentials
- `backend/prisma/*.db` — local SQLite databases
- Any file containing passwords, API keys, or tokens

The `.gitignore` covers these patterns, but `git add -f` can bypass it. If a secret is accidentally committed, treat it as compromised and rotate the credential immediately — git history rewrites do not guarantee removal from GitHub caches or forks.

## Database

Schema defined in `backend/prisma/schema.prisma`. To apply changes:
```bash
npx prisma migrate dev   # Create and apply migration (dev)
npx prisma generate      # Regenerate Prisma client after schema changes
```

The Docker `start:prod` script runs `prisma migrate deploy` automatically before starting the server.

---

## VPS Deploy (Hostinger)

### Infrastructure
- **VPS**: KVM2 (2 vCPU, 8 GB RAM) — Puppeteer/Chromium require memory headroom.
- **OS**: Ubuntu 22.04 LTS.
- **Domain**: `juntosnameta.com`
- **Note**: The VPS also hosts `realnaveia.com.br`. Host Nginx acts as the central reverse proxy for both projects.

### Architecture
```
https://juntosnameta.com/          → frontend container (127.0.0.1:8081)
https://juntosnameta.com/api/*     → backend container (127.0.0.1:3001), Nginx strips /api
https://juntosnameta.com/webhooks/ → backend container (127.0.0.1:3001), used by Stripe
https://realnaveia.com.br/         → realnaveia nginx container (127.0.0.1:7080)
MySQL                              → internal Docker network only (no external port)
```

Host Nginx (installed on Ubuntu) terminates TLS for both domains and proxies to internal ports. Docker containers bind only to `127.0.0.1`.

### Files
| File | Purpose |
|---|---|
| `docker-compose.yml` | Base — used for local development |
| `docker-compose.prod.yml` | Production overrides (ports with `!override`, restarts, `VITE_API_URL=/api`) |
| `deploy/nginx.conf` | Host Nginx template — already deployed to `/etc/nginx/sites-available/juntosnameta` |

### Subsequent deploys
```bash
cd /root/juntosnameta
git pull origin main
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

### Updating backend environment variables
`docker compose restart` does **not** reload `env_file`. To apply `.env` changes:
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --force-recreate backend
```

### VITE_API_URL
- **Local dev**: `http://localhost:3000` (set in `frontend/.env`, not committed)
- **Production**: `/api` (injected as Docker build arg in `docker-compose.prod.yml` — no domain hardcoded in the image)

---

## Versioning Workflow

Every new feature follows this branching strategy:

```
main (stable)
 └── feature/my-feature       ← branch off updated main
      └── merge into develop  ← validate integration
           └── merge into main ← only after develop is clean and conflict-free
```

Step by step:

```bash
# 1. Always start from an updated main
git checkout main
git pull origin main

# 2. Create the feature branch
git checkout -b feature/my-feature

# 3. Work, commit, push
git push -u origin feature/my-feature

# 4. Merge into develop to validate
git checkout develop
git pull origin develop
git merge feature/my-feature
git push origin develop

# 5. Only if develop is clean, merge into main
git checkout main
git merge develop
git push origin main
```

Rules:
- Branch names: `feature/`, `fix/`, `refactor/`, `test/`, `chore/` prefixes.
- Never commit directly to `main` or `develop`.
- Resolve all merge conflicts in the feature branch before merging upstream.
- Delete the feature branch after merging to main: `git branch -d feature/my-feature`.

---

## Testing Requirements

**Every new feature must ship with tests.** This is non-negotiable for auth, payments, PDF generation, and any other business-critical path.

### Where tests live

```
backend/tests/
├── mocks/         # Gateway mock implementations (one per interface)
└── unit/
    ├── auth/      # Login, ForgotPassword, ResetPassword
    ├── pdfConfiguration/  # CreatePdfOrder, ConfirmPdfPayment, DownloadPdf
    └── user/      # User entity and CRUD use cases
```

### Running tests

```bash
cd backend
npx jest --no-coverage                             # all tests
npx jest --testPathPatterns="unit/auth"            # specific suite
npx jest --testPathPatterns="Login"                # single file
```

Note: the flag is `--testPathPatterns` (plural) — Jest 30+ dropped the singular `--testPathPattern`.

### How to write a new test

1. Create a mock in `tests/mocks/` implementing the relevant gateway interface. Track calls with public flags (`saveCalled`, `calledWith`, etc.).
2. Create the test file in the matching `tests/unit/<domain>/` directory.
3. Follow the AAA pattern (Arrange → Act → Assert) used throughout the codebase.
4. Cover: the happy path, each error/edge case the use case explicitly handles, and that gateway methods are called with the expected arguments.

---

## Common Hurdles

### `.env` accidentally committed and pushed

**Symptom:** Credentials appear in git history or GitHub.

**Solution:**
```bash
# Remove from all history (run twice on Windows if it fails mid-way — use --force)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# Clean local refs
git for-each-ref --format="delete %(refname)" refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# Overwrite remote
git push origin main --force
```

**Important:** The leaked credential must be rotated immediately — GitHub caches content even after force pushes, and forks are not affected by history rewrites.

---

### `git filter-branch` fails on Windows mid-rewrite

**Symptom:** Error `could not write rewritten commit` or `Device or resource busy` — leaves a stale `.git-rewrite/` directory.

**Solution:** Run the same command again with `--force`. The second run uses the already-written rewrite state and completes successfully. Delete the `.git-rewrite/` folder afterwards if it persists.

---

### Puppeteer fails to launch Chromium

**Symptom:** `Error: Failed to launch the browser process` when generating PDFs.

**Cause:** `PUPPETEER_EXECUTABLE_PATH` is not set or points to the wrong binary.

**Solution:**
- In Docker: set `PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium` (installed in the Dockerfile).
- Locally: install Chromium and point the variable to its binary, or remove the variable to let Puppeteer use its bundled browser.

---

### Backend crashes on startup because MySQL is not ready

**Symptom:** Prisma migration fails with a connection refused error immediately after `docker-compose up`.

**Cause:** The `backend` container starts before MySQL finishes its initialization.

**Solution:** The `wait-for-it.sh` script in `backend/` handles this — it is called in the `start:prod` script. Do not remove or bypass this script. If the issue persists, increase the timeout in `wait-for-it.sh`.

---

### CORS errors in production

**Symptom:** Browser blocks API requests with `Access-Control-Allow-Origin` errors after deploy.

**Cause:** `ALLOWED_ORIGINS` in the backend `.env` still contains `http://localhost` instead of the production domain.

**Solution:** Set `ALLOWED_ORIGINS` to the exact frontend origin (e.g., `https://juntosnameta.com`). Multiple origins are supported as a comma-separated list — check `api.express.ts` for the parsing logic.

---

### Mock `findByEmail` / `findById` always returning a user

**Symptom:** Tests for "user not found" scenarios pass unexpectedly or never reach the error branch.

**Cause:** `UserGatewayMock` returns a user by default. To simulate a missing user, set the flags:

```typescript
userGateway.findByEmailReturnNull = true;  // findByEmail returns null
userGateway.findByIdReturnNull = true;     // findById returns null
```

To return a specific user (e.g., with a known bcrypt hash for Login tests):

```typescript
userGateway.userToReturn = User.with({ id: '...', hashedPassword: hashSync('pass', 10), ... });
```

---

### `docker compose restart` doesn't apply new `.env` values

**Symptom:** Backend still uses old environment variable values after editing `backend/.env` on the VPS.

**Cause:** `restart` re-runs the existing container without re-reading `env_file`. Only container recreation picks up new values.

**Solution:**
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --force-recreate backend
```

---

### `wait-for-it.sh: Permission denied` on backend startup

**Symptom:** Backend container crashes with exit code 126 and `Permission denied` on `wait-for-it.sh`.

**Cause:** `COPY . .` in the Dockerfile overwrites the `chmod +x` applied earlier. Git on Windows does not preserve the executable bit, so the file lands non-executable in the build context.

**Solution:** The `chmod +x wait-for-it.sh` line in the Dockerfile must come **after** `COPY . .`, not before it.
