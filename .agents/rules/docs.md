# Documentation Rules

Status tags are defined in `.agents/rules/00-core.md` at the repo root.
Everything here depends on tools that are not installed yet (Scramble, openapi-typescript; Storybook is installed), so these rules are [target] until the CI steps exist.
Tool rules: `backend/.agents/rules/api-docs.md`, `frontend/.agents/rules/storybook.md`.

Purpose: documentation exists so the owner can learn how the system works. Generate it from code where possible; write by hand only the why and how.

- DOC-1 [target] Generated docs come first. Hand-written docs (`docs/`) explain why and how, link to the code, and never copy what a generated doc already shows (CORE-15). Check: no hand-written doc contains a pasted endpoint list, props table or type definition.
- DOC-2 [target] The exported OpenAPI spec (`backend/api.json`, the file `php artisan scramble:export` writes) and the generated frontend types (`frontend/src/types/api.d.ts`) are committed. CI exports the spec, regenerates the types and fails on `git diff --exit-code`. The rule becomes [enforced] when that CI step exists.
- DOC-3 [target] A change to a route, FormRequest, Resource or enum re-exports the spec and regenerates the types in the same change. Check: `git diff --exit-code` is clean after both commands.
- DOC-4 [target] Frontend API types come only from the generated file. Do not hand-write a second copy of an API shape (FE-8, FORM-9).
- DOC-5 [target] A change to how a shared component looks or behaves updates its stories in the same change (SB-1).
- DOC-6 [target] JSON API success, pagination, no-content, and error response shapes are documented in one contract and verified by backend contract tests. Frontend API clients, test handlers, and generated types follow the same contract.
- DOC-7 [target] OpenAPI export and frontend API-type generation are evaluated only after the response contract is stable. New tooling requires owner approval (CORE-3); once installed, API contract changes regenerate and verify both artifacts.
