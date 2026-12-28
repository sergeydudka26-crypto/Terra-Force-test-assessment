# Terra Force: Agent Guide

Car inventory app: Laravel 13 REST API (`backend/`) + Next.js 16 frontend (`frontend/`).

## Definition of done

A task is NOT complete until every applicable item passes. Report the result of each.

- Backend changed: Pint, PHPStan, PHPUnit, coverage not below threshold (output attached) (commands in `.agents/rules/commands.md`).
- Frontend changed: lint, `npx tsc --noEmit` (typecheck), `npm run format:check`, `npm run test:coverage`, build.
- New or changed behaviour has tests: backend PHPUnit; frontend Vitest (`frontend/.agents/rules/testing.md`). UI changes are also verified in the running app.
- API contract changed (route, FormRequest, Resource, enum): re-export the spec and regenerate the frontend types. This applies once Scramble and `api:types` are installed (`.agents/rules/docs.md`, DOC-3).
- No unrelated files modified.
- **Multilingualism**:
  - Do not hardcode static text. Always check `translates` table first. If missing, create/update entry.
  - After every task, run `php artisan app:build-lang` from `backend/`. It generates backend and frontend language files; there is no separate frontend language-generation command.
  - `App\Enums\Language` is the canonical locale registry; the frontend locale list and generated messages must stay aligned.
- **API responses**:
  - Successful resources use `{ "data": ... }`; paginated collections include `data`, `links`, and `meta`.
  - No-content operations return 204. JSON errors use `message` and may include `errors`.
  - API response changes require backend contract tests and matching frontend client/handler updates.
- If something could not be run, say so explicitly. Never claim a check passed without running it.

## How rules are organised

Rules are layered. Load only what the task needs.

| Layer    | Files                                                              | When                         |
| -------- | ------------------------------------------------------------------ | ---------------------------- |
| Always   | this file, `.agents/rules/00-core.md`, `.agents/rules/commands.md`, `.agents/rules/docs.md` | every task                   |
| Backend  | `backend/AGENTS.md` + `backend/.agents/rules/*.md`                 | any change under `backend/`  |
| Frontend | `frontend/AGENTS.md` + `frontend/.agents/rules/*.md`               | any change under `frontend/` |

Project maps live in `.agents/project/`; the stack-specific architecture maps are linked from `backend/AGENTS.md` and `frontend/AGENTS.md`.

The nearest `AGENTS.md` to the file you are editing wins on conflicts.
Shared rules live in the root `.agents/rules/`, stack rules in `<stack>/.agents/rules/`.
`.clinerules` and `.cursorrules` are thin pointers to this file. Do not copy rules into them.
