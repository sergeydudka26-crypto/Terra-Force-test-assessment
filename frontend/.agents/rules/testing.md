# Frontend Testing Rules

There is no frontend test setup yet. Until there is, the definition of done is lint, typecheck,
build and manual verification (see `frontend/AGENTS.md`).

- FTEST-13 [target] All components and API requests are tested with Vitest. A task is complete only when feature tests exist, pass, and all other quality gates pass.

- FTEST-1 [target] Test stack: Vitest, React Testing Library, and MSW for API mocking (not installed yet; pre-approved). Tests sit next to the code as `*.test.ts(x)`.
- FTEST-2 [target] Test behaviour users see, not implementation details. Do not test MUI internals.
- FTEST-3 [target] Cover: the `request()` / `ApiError` mapping, key factories plus invalidation after mutations, form validation and 422 mapping, and the `ConfirmDialog` flow (confirm, cancel, blocked by 409).
- FTEST-4 [convention] A bug fix starts with a test that reproduces it, once the test setup exists.
- FTEST-5 [convention] Add `vitest` to the definition of done in `frontend/AGENTS.md` in the same change that installs it.
