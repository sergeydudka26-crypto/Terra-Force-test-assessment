# Frontend Testing Rules

- FTEST-13 [enforced] New and changed user-visible behaviour and API-request behaviour have focused Vitest tests. A task is complete only when those tests and all other applicable quality gates pass.

- FTEST-1 [enforced] Test stack: Vitest, React Testing Library, and MSW for API mocking. Tests sit next to the code as `*.test.ts(x)`.
- FTEST-14 [convention] `msw-storybook-addon@3.0.4` peers `msw ^2.0.0`; the installed `msw@2.15.0` satisfies it. Verify package compatibility with `npm ls msw msw-storybook-addon --depth=0` before upgrades; do not force peer conflicts with `--legacy-peer-deps`.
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
- FTEST-18 [target] Similar resource pages should share test-suite helpers once those helpers exist in `src/test/`. Until then, add focused tests next to changed pages; do not import or assume unavailable suite functions.
- FTEST-19 [target] Coverage: `vitest.config.mts` has `coverage` (provider v8, include/exclude per `.agents/rules/00-core.md` CORE-28) and there is an `npm run test:coverage` script.
