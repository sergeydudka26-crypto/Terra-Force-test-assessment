# Terra Force

Full-stack car inventory application: a Laravel 13 REST API and a Next.js 16 frontend.

[![Code Quality](https://github.com/sergeydudka26-crypto/Terra-Force-test-assessment/actions/workflows/quality.yml/badge.svg)](https://github.com/sergeydudka26-crypto/Terra-Force-test-assessment/actions/workflows/quality.yml)

## Features

- **Cars**: CRUD with manufacturer and dealer relations, filtering by model, color, VIN, status, manufacturer and dealer, sorting by id, model, year and price, server-side pagination.
- **Manufacturers and dealers**: CRUD. Conflicting operations return HTTP 409 with a message.
- **Employees and sales**: employee CRUD; sales list and details.
- **Users**: CRUD for authenticated users.
- **Translations**: managed through the API and compiled into backend and frontend language files.
- **Authentication**: login with Sanctum API tokens.

## Architecture

```text
Browser → Next.js (App Router, TanStack Query) → /api/v1 → Laravel 13 (Sanctum, Eloquent) → SQLite
```

Key decisions:

- **Sanctum bearer tokens.** The API is stateless. The frontend keeps the token in `localStorage` and sends it as `Authorization: Bearer <token>`. Trade-off: any script running on the page can read the token. A httpOnly cookie with Sanctum SPA authentication is the stronger option and is listed under Known limitations.
- **One response contract.** Successful resources are `{ "data": ... }`. Paginated lists add `links` and `meta`. Errors use `message` and an optional `errors` map. No-content operations return HTTP 204.
- **Server state with TanStack Query, forms with react-hook-form.** Validation is defined on the server in Laravel FormRequests.
- **Translations in the database.** The `translates` table is the source. `php artisan app:build-lang` generates the backend and frontend language files. The generated frontend files under `frontend/langs/` are committed because the test suite imports them.
- **SQLite by default.** Zero setup for local development. The database file is ignored by git.

Project layout:

```text
backend/    Laravel 13 REST API (see backend/README.md)
frontend/   Next.js 16 application (see frontend/README.md)
.agents/    Rules for AI coding agents, shared by backend and frontend
```

## Requirements

- Node.js 22+ and npm
- PHP 8.4+ with `pdo_sqlite`, `mbstring`, `curl`, `zip`, `dom`, `libxml`, `pcntl`
- Composer 2

## Getting started

From the project root:

```bash
npm run setup
npm run dev
```

`npm run setup` installs root, backend and frontend dependencies, creates `backend/.env` from `.env.example`, creates the SQLite database, runs migrations with seed data and builds the language files. It works in PowerShell, cmd and bash.

`npm run dev` starts the API and the frontend together.

- Frontend: http://localhost:3000
- Backend API: http://127.0.0.1:8000/api/v1

### Configuration

- `backend/.env`: created by the setup script. Edit it if needed. SQLite is configured by default.
- `frontend/.env.local` (optional): set `NEXT_PUBLIC_API_URL` to point the frontend at another API. The default is `http://127.0.0.1:8000/api/v1`.

### Local sample account

Created by the seeders. For local development only.

- Email: `test@gmail.com`
- Password: `12345678`

## Commands

Run from the project root.

| Command                  | What it does                                      |
| ------------------------ | ------------------------------------------------- |
| `npm run setup`          | Install all dependencies and prepare the backend  |
| `npm run dev`            | Run the API and the frontend together             |
| `npm run dev:backend`    | Run only the API                                  |
| `npm run dev:frontend`   | Run only the frontend                             |
| `npm run db:migrate`     | Run database migrations                           |
| `npm run db:seed`        | Seed sample data                                  |
| `npm run app:build-lang` | Regenerate backend and frontend translation files |
| `npm run backend-test`   | Run backend feature tests                         |
| `npm run frontend-test`  | Run frontend tests                                |
| `npm run test-all`       | Run every quality check for both apps             |

## Testing and coverage

**Backend** uses PHPUnit feature tests (`backend/tests/Feature/`), one file per resource, plus `ApiResponseContractTest`, which checks the response shapes described above. Static analysis uses Larastan at level 6. Code style uses Laravel Pint.

**Frontend** uses Vitest with jsdom and React Testing Library. MSW mocks the API. Shared components have Storybook stories.

**Coverage** is enforced in CI with a minimum of 70% lines for both apps. The target is 80%.

```bash
# Backend (requires PCOV or Xdebug)
cd backend && php artisan test --coverage --min=70

# Frontend
cd frontend && npm run test:coverage
```

## CI

The `Code Quality` workflow (`.github/workflows/quality.yml`) runs on pushes and pull requests to `main` and `development`.

- **Backend job:** Pint, Larastan, PHPUnit with coverage gate.
- **Frontend job:** ESLint, Prettier check, TypeScript typecheck, production build, Vitest with coverage.

## API

Base path: `/api/v1`. All routes except `POST /auth/login` require `Authorization: Bearer <token>`.

- Successful single resource: `{ "data": ... }`
- Paginated collection: `data`, `links`, `meta`
- Errors: `message`, optional `errors` (field-level validation)
- No content: HTTP 204

Endpoint details are in [backend/README.md](backend/README.md#endpoints).

## Security notes

- The sample account and password are for local development only. Change them or remove the seeder before any shared deployment.
- The auth token is stored in `localStorage`. See Architecture for the trade-off.

## Known limitations

- Not every shared frontend component has a Storybook story yet. Coverage of stories is tracked in `frontend/.agents/rules/storybook.md`.
- The token is kept in `localStorage`. Moving it to a httpOnly cookie is planned.

## Working with AI coding agents

The repository contains rules for AI coding agents, layered so that each task loads only what it needs:

- `AGENTS.md`: definition of done and how the rule files are organised.
- `.agents/rules/`: shared rules (core, commands, docs).
- `backend/.agents/rules/` and `frontend/.agents/rules/`: stack-specific rules.
- `.clinerules`, `.cursorrules` and `CLAUDE.md` point to `AGENTS.md`. They do not duplicate rules.
