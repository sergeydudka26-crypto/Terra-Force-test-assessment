# Terra Force

A full-stack car inventory application with a Laravel API and a Next.js frontend.

## Project Structure

- `backend/` — Laravel 13 REST API
- `frontend/` — Next.js 16 application (App Router)
- `package.json` — root scripts for installing dependencies and running both apps

## Technologies

- **Backend**: Laravel 13, PHP 8.4+, Composer, SQLite
- **Frontend**: Next.js 16, React 19, TypeScript strict, Tailwind 4, MUI 5, TanStack Query 5, react-hook-form, Vitest
- **API**: Laravel JSON Resources; success payloads use `data`, paginated collections include `links` and `meta`, errors use `message` and optional `errors`
- **Data Fetching**: TanStack Query for server state
- **Forms**: react-hook-form; server-side validation is defined by Laravel FormRequests
- **UI/UX**: Tailwind utility classes, MUI interactive components, `next-intl` translations
- **Testing**: Vitest with React Testing Library and MSW for API mocking

## Module Structure

- `frontend/src/components/Buttons/` — shared text button with create/update variants, tests, and stories
- `frontend/src/components/IconButtons/` — shared icon button variants, tests, and stories
- `frontend/src/components/Auth/` — route authentication guard
- `frontend/src/components/Layout/` — page header
- `frontend/src/components/Toast/` — Toast notifications
- `frontend/src/components/Dialog/` — Dialog modals
- `frontend/src/components/Snackbar/` — Snackbar provider and component
- `frontend/src/api/` — API client and resource definitions
- `frontend/app/` — App Router pages for cars, dealers, employees, manufacturers, sales, translations, and users
- `frontend/src/providers/` — Authentication, internationalization, theme, snackbar, and confirmation providers
- `frontend/src/components/DataGrid/hooks/` — Data grid filtering, pagination, and sorting hooks
- `backend/app/Http/Controllers/` — API endpoint orchestration
- `backend/app/Http/Requests/` — API input validation
- `backend/app/Http/Resources/` — JSON response serialization
- `backend/app/Models/` — Eloquent models and relationships
- `backend/routes/api.php` — Versioned API routes
- `frontend/src/test/` — Test utilities and fixtures

## Run the Application

From the project root:

```powershell
npm run setup
npm run dev
```

`npm run setup` installs root, backend, and frontend dependencies, initializes the backend environment/database, and builds language files. For existing installations, use the database and language commands below as needed.

- Frontend: http://localhost:3000
- Backend API: http://127.0.0.1:8000/api/v1

## Environment Variables

Copy `.env.example` to `.env` in the `backend/` directory and configure it if necessary (SQLite is configured by default).
The frontend API URL can be overridden with `NEXT_PUBLIC_API_URL` in `frontend/.env.local`.

## API response contract

- Successful single-resource responses use `{ "data": ... }`.
- Paginated collections use `data`, `links`, and `meta`.
- JSON errors use `message` and may include field-level `errors`.
- Successful operations with no response body return HTTP 204.
- Login returns its token object under `data`.

The versioned API is rooted at `/api/v1`; most endpoints require Sanctum authentication.

## Development commands

From the project root:

```powershell
npm run db:migrate
npm run db:seed
npm run app:build-lang
```

## Account Details

For local development only, after seeding the backend database, the sample account can be used to log in:

- **Email**: `test@gmail.com`
- **Password**: `12345678`
