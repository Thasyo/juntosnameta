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
