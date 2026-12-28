# Terra Force: Frontend

Next.js 16 (App Router) client for the Terra Force API. It manages cars, dealers, manufacturers, employees, sales, users and translations.

## Stack

- Next.js 16, React 19, TypeScript (strict)
- Tailwind CSS 4 for styling, MUI 5 for interactive components
- TanStack Query 5 for server state
- react-hook-form for forms
- next-intl for translations
- Vitest with jsdom and React Testing Library, MSW for API mocking
- Storybook 11 for shared components

## Requirements

- Node.js 22+ and npm (CI uses Node 22)
- The backend API running (see the root README)

## Setup

From the project root, `npm run setup` installs everything. In this folder only:

```bash
npm install
npm run dev
```

The app runs at http://localhost:3000.

### Configuration

Create `frontend/.env.local` to change the API address:

```bash
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
```

Only `NEXT_PUBLIC_*` variables reach the browser. Do not put secrets in them.

## Scripts

| Command                   | What it does                                   |
| ------------------------- | ---------------------------------------------- |
| `npm run dev`             | Start the development server on port 3000      |
| `npm run build`           | Production build                               |
| `npm run start`           | Serve the production build                     |
| `npm run lint`            | ESLint                                         |
| `npm run format`          | Prettier, writes changes                       |
| `npm run format:check`    | Prettier, checks only                          |
| `npx tsc --noEmit`        | TypeScript typecheck                           |
| `npm run test`            | Vitest, single run                             |
| `npm run test:coverage`   | Vitest with coverage report and thresholds     |
| `npm run storybook`       | Storybook on http://localhost:6006             |
| `npm run build-storybook` | Static Storybook build                         |
| `npm run test-all`        | Lint, format check, typecheck, build and tests |

## Project structure

```text
app/                          App Router pages
  cars/                       list, create, [id] edit
  dealers/, employees/, manufacturers/, sales/, users/, translates/
  login/
  layout.tsx, page.tsx, globals.css
src/
  api/                        API client and one module per resource
  components/                 Shared components, one component per file
    Auth/                     Route authentication guard
    Buttons/, IconButtons/    Shared button variants
    ConfirmDialog/, Dialog/   Confirmation and modal dialogs
    Dashboard/                Statistics and latest sales
    DataGrid/                 Table with filters, sorting and pagination
    Form/                     Form fields built on react-hook-form
    Layout/                   Page header
    Loading/                  Loading state
    Navbar/, Sidebar/         Application navigation
    Snackbar/, Toast/         Notifications
  config/                     Languages and API configuration
  providers/                  Auth, i18n, snackbar, confirmation, theme
  test/                       Test utilities, MSW handlers, fixtures
  types/                      Types for API resources and enums
langs/                        Generated locale files (committed, used by tests)
i18n/                         next-intl configuration
.storybook/                   Storybook configuration
```

## Conventions

- One component per file. Shared components live in `src/components/<Name>/` with their tests and stories next to them.
- All API calls go through `src/api/`. Do not call `fetch` from components.
- API shapes are typed in `src/types/`.
- Text is translated through the translations table. Do not hardcode user-facing strings. After changing translations, run `npm run app:build-lang` from the root.
- UI and styling rules: `frontend/.agents/rules/ui.md`. React and Next.js rules: `frontend/.agents/rules/react-next.md`.

## Testing

Tests run with Vitest in a jsdom environment.

- Component tests use React Testing Library.
- API calls are mocked with MSW. Handlers are in `src/test/handlers.ts`, shared fixtures in `src/test/fixtures.ts`.
- Coverage is measured with the v8 provider. CI enforces a minimum of 70% for lines, functions, branches and statements. The target is 80%.

```bash
npm run test
npm run test:coverage
```

## Storybook

```bash
npm run storybook
```

Stories live next to their components as `*.stories.tsx` and use `autodocs`. Stories get data from typed fixtures and MSW handlers, never from the network. The accessibility addon checks each story. A known violation is marked `todo` on its story, with a comment naming the rule.

Stories and the Storybook setup are described in `frontend/.agents/rules/storybook.md`.
