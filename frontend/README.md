# Frontend

Next.js 16 application for managing cars, dealers, manufacturers, employees, users, and sales. This is the client side of the Terra Force car inventory app, backed by a Laravel 13 REST API.

## Project Structure

- `app/` — Next.js App Router pages (list, create, edit)
- `src/components/` — shared components, one component per file:
  - `Buttons/` — shared `Button` with create/update variants, tests, and stories
  - `IconButtons/` — shared `IconButton` variants, tests, and stories
  - `Auth/` — route authentication guard
  - `Layout/` — page header
  - `Toast/` — Toast notification component
  - `Dialog/` — Dialog wrapper component
  - `Snackbar/` — Snackbar toast stack component
  - `ConfirmDialog/` — shared confirm dialog
  - `DataGrid/` — data grid table component
  - `Form/` — form field components
  - `Loading/` — loading state component
  - `Navbar/`, `Sidebar/` — layout components
- `src/api/` — API client and resource definitions (`createResource`)
- `src/providers/` — SnackbarProvider and other context providers
- `src/test/` — test utilities and fixtures
- `src/types/` — TypeScript types
- `src/components/DataGrid/hooks/` — local filtering, pagination, and sorting hooks
- `i18n/` — locale routing and supported-locale configuration

## Technologies

- **Next.js 16** (App Router, Turbopack)
- **React 19**, TypeScript strict mode
- **Tailwind 4** — utility classes only, color tokens from `globals.css`
- **MUI 5** — component behavior for interactive elements
- **TanStack Query 5** — server state with key factories and automatic invalidation
- **react-hook-form** — form state management
- **next-intl** — internationalization/translations
- **Vitest** + React Testing Library + MSW — testing

## Requirements

- Node.js
- npm

## Install

From the project root, install all project dependencies:

```powershell
npm run setup
```

To install only frontend dependencies, run from this directory:

```powershell
npm install
```

## Run

From the project root:

```powershell
npm run dev
```

Or from this directory:

```powershell
npm run dev
```

Open http://localhost:3000.

## API Configuration

The frontend uses this API URL by default:

```text
http://127.0.0.1:8000/api/v1
```

To override it, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
```

Successful resource responses are wrapped in `data`; paginated lists also contain `links` and `meta`. JSON errors use `message` and may include `errors`. API definitions are currently maintained in `src/api/` and `src/types/`; generated API types are not installed yet.

## Translations

Translations are seeded in the backend and generated for both applications with `php artisan app:build-lang` from `backend/`. The backend `Language` enum is the canonical supported-locale list; generated `langs/locales.ts` is used by frontend routing and API language negotiation.

## Available Scripts

```powershell
npm run dev
npm run build
npm run start
npm run lint
npx tsc --noEmit
npm run format:check
npm run test:coverage
```

The app uses Next.js, React, TypeScript, MUI, TanStack Query, and React Hook Form.
