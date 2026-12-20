# Frontend Testing Rules

- FTEST-13 [enforced] All components and API requests are tested with Vitest. A task is complete only when feature tests exist, pass, and all other quality gates pass.

- FTEST-1 [enforced] Test stack: Vitest, React Testing Library, and MSW for API mocking. Tests sit next to the code as `*.test.ts(x)`.
- FTEST-14 [convention] MSW version pin: `msw-storybook-addon@3` peers `msw ^2.0.0` and does not support MSW 3, while the project has `msw@^3` — a peer conflict not forced with `--legacy-peer-deps`. Do not add `msw@3` or `--legacy-peer-deps` to force it; keep MSW at its current version until the addon supports MSW 3.
- FTEST-2 [enforced] Test behaviour users see, not implementation details. Do not test MUI internals.
- FTEST-3 [enforced] Cover: the `request()` / `ApiError` mapping, key factories plus invalidation after mutations, form validation and 422 mapping, and the `ConfirmDialog` flow (confirm, cancel, blocked by 409).
- FTEST-4 [convention] A bug fix starts with a test that reproduces it.
- FTEST-5 [enforced] Add `vitest` to the definition of done in `frontend/AGENTS.md`.
