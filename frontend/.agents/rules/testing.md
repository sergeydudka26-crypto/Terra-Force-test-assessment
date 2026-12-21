# Frontend Testing Rules

- FTEST-13 [enforced] All components and API requests are tested with Vitest. A task is complete only when feature tests exist, pass, and all other quality gates pass.

- FTEST-1 [enforced] Test stack: Vitest, React Testing Library, and MSW for API mocking. Tests sit next to the code as `*.test.ts(x)`.
- FTEST-14 [convention] MSW version pin: `msw-storybook-addon@3` peers `msw ^2.0.0` and does not support MSW 3, while the project has `msw@^3` — a peer conflict not forced with `--legacy-peer-deps`. Do not add `msw@3` or `--legacy-peer-deps` to force it; keep MSW at its current version until the addon supports MSW 3.
- FTEST-2 [enforced] Test behaviour users see, not implementation details. Do not test MUI internals.
- FTEST-3 [enforced] Cover: the `request()` / `ApiError` mapping, key factories plus invalidation after mutations, form validation and 422 mapping, and the `ConfirmDialog` flow (confirm, cancel, blocked by 409).
- FTEST-4 [convention] A bug fix starts with a test that reproduces it.
- FTEST-5 [enforced] Add `vitest` to the definition of done in `frontend/AGENTS.md`.

## Test helpers

- FTEST-15 [convention] Shared test helpers live in `src/test/`:
  - `src/test/renderWithProviders.tsx` — wraps the component with QueryClient (`retry: false`), theme, Snackbar/Confirm/Auth providers, and the translations provider if the app uses it.
  - `src/test/fixtures.ts` — typed fixtures based on `src/types/*`, no `any`.
  - `src/test/handlers.ts` — MSW handlers.
  - Mock of `next/navigation` is in one place only.
- FTEST-16 [convention] API is mocked only via MSW (`server.use`), not by replacing `fetch` and not by replacing `request()`. `onUnhandledRequest: 'error'` stays.
- FTEST-17 [convention] In new tests use `@testing-library/user-event` instead of `fireEvent`; find elements by role or label.
- FTEST-18 [convention] Similar pages (list/create/[id] for cars, dealers, manufacturers, employees, users) are tested by shared suite functions from `src/test/` (e.g. `describeListPage`, `describeCreatePage`, `describeEditPage`). `page.test.tsx` stays next to the page (FTEST-1) and stays thin, with resource settings. Each suite checks: data render, filter/sort/pagination (in query params), form validation, 422 mapped to fields, correct request body sent, redirect and snackbar, ConfirmDialog flow (confirm, cancel, blocked by 409).
- FTEST-19 [target] Coverage: `vitest.config.mts` has `coverage` (provider v8, include/exclude per `.agents/rules/00-core.md` CORE-28) and there is an `npm run test:coverage` script.
