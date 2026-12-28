# Frontend Project Map

Next.js 16 App Router, React 19, strict TypeScript, API base URL configured by
`NEXT_PUBLIC_API_URL`.

## Routes

- `app/page.tsx`: dashboard.
- `app/login/`: login form.
- `app/cars/`, `dealers/`, `employees/`, `manufacturers/`, and `users/`: list,
  `create/`, and `[id]/` edit routes.
- `app/sales/` and `app/translates/`: list routes.
- `app/layout.tsx`: global styles, navigation, auth guard, and providers.

Pages currently use client-side React hooks. New routes should follow the
Server-Component target in `react-next.md` where compatible with their behavior.

## Modules

- `src/api/`: fetch client, error type, query serialization, and resource clients.
  Resource success responses are unwrapped from the API `data` field here.
- `src/types/`: hand-maintained entity and request-input types.
- `src/components/`: shared forms, buttons, dialogs, snackbar, navbar/sidebar,
  custom data grid, and loading components, grouped by responsibility.
- `src/components/Buttons/Button.tsx`: shared create/update text button variants.
- `src/components/IconButtons/IconButton.tsx`: shared edit/delete/back/theme
  icon-button variants. Each shared button component keeps its tests and
  Storybook story beside the implementation.
- `src/components/Auth/AuthGuard.tsx`: route authentication guard.
- `src/components/Layout/PageHeader.tsx`: shared page heading and actions.
- `src/components/Navbar/ThemeSwitcher.tsx`: application theme controls.
- `src/components/DataGrid/hooks/`: filters, sort, and page state.
- `src/providers/`: auth, query, i18n, theme, confirmation, and snackbar state.
- `i18n/`: next-intl routing configuration.
- `langs/`: generated locale JSON and `locales.ts`; do not edit generated files.
- `src/test/`: fixtures, MSW handlers/server, navigation mock, and render helper.
- There is no general-purpose `src/components/ui/` directory; components are
  grouped by responsibility.

There is no `src/features/` or top-level `src/hooks/` directory yet. API types are
not generated from OpenAPI yet. Do not describe these targets as implemented.

## Verification

Vitest tests are colocated with modules or routes. Follow `frontend/AGENTS.md` and
all files in `frontend/.agents/rules/` before frontend changes.
