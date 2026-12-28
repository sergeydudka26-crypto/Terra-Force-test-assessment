# Frontend Architecture

Terra Force's frontend is a Next.js 16 App Router application using React 19 and
TypeScript. Stack-specific instructions are in `frontend/AGENTS.md`.

- Routes: `frontend/app/` contains the dashboard, login, and resource list,
  create, and edit pages for cars, dealers, employees, manufacturers, and users;
  sales and translations currently have list pages.
- Shared UI: `frontend/src/components/` contains form fields, buttons, dialogs,
  notifications, navigation, loading states, and the custom data grid.
- Data grid hooks: `frontend/src/components/DataGrid/hooks/` handles filtering,
  sorting, and pagination. There is no general `src/hooks/` directory.
- API: `frontend/src/api/` contains the fetch client and resource modules;
  `frontend/src/types/` contains hand-maintained entity and input types.
- Providers: `frontend/src/providers/` supplies auth, i18n, theme, query,
  confirmation, and snackbar contexts.
- Localization: `frontend/langs/` contains generated messages and a generated
  locale registry. The registry is generated from the backend Language enum.
- Tests: Vitest tests live beside source files or beside App Router pages;
  `frontend/src/test/` contains fixtures, MSW handlers, and render helpers.

Feature folders such as `src/features/`, a general hooks directory, and generated
API types are not currently present. Treat their use in target rules as future
architecture, not as existing code.
