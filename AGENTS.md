# Terra Force: Agent Guide

Car inventory app: Laravel 13 REST API (`backend/`) + Next.js 16 frontend (`frontend/`).

## Definition of done

A task is NOT complete until every applicable item passes. Report the result of each.

- Backend changed: Pint, PHPStan, PHPUnit (commands in `.agents/rules/commands.md`).
- Backend changed: Pint, PHPStan, PHPUnit (commands in `.agents/rules/commands.md`).
- Frontend changed: lint, `npx tsc --noEmit` (typecheck), `npm run format:check`, `npm run test`, build.
- New or changed behaviour has tests: backend PHPUnit; frontend Vitest (`frontend/.agents/rules/testing.md`). UI changes are also verified in the running app.
- API contract changed (route, FormRequest, Resource, enum): re-export the spec and regenerate the frontend types. This applies once Scramble and `api:types` are installed (`.agents/rules/docs.md`, DOC-3).
- No unrelated files modified.
- **Multilingualism**:
  - Do not hardcode static text. Always check `translates` table first. If missing, create/update entry.
  - After every task, run `app:build-lang` (backend) and equivalent frontend build command.
- If something could not be run, say so explicitly. Never claim a check passed without running it.

## How rules are organised

Rules are layered. Load only what the task needs.

| Layer    | Files                                                              | When                         |
| -------- | ------------------------------------------------------------------ | ---------------------------- |
| Always   | this file, `.agents/rules/00-core.md`, `.agents/rules/commands.md`, `.agents/rules/docs.md` | every task                   |
| Backend  | `backend/AGENTS.md` + `backend/.agents/rules/*.md`                 | any change under `backend/`  |
| Frontend | `frontend/AGENTS.md` + `frontend/.agents/rules/*.md`               | any change under `frontend/` |

The nearest `AGENTS.md` to the file you are editing wins on conflicts.
Shared rules live in the root `.agents/rules/`, stack rules in `<stack>/.agents/rules/`.
`.clinerules` and `.cursorrules` are thin pointers to this file. Do not copy rules into them.
