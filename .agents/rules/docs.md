# Documentation Rules

Status tags are defined in `.agents/rules/00-core.md` at the repo root.
Tool rules: `frontend/.agents/rules/storybook.md`.

Purpose: documentation exists so the owner can learn how the system works. Generate it from code where possible; write by hand only the why and how.

- DOC-1 [target] Generated docs come first. Hand-written docs (`docs/`) explain why and how, link to the code, and never copy what a generated doc already shows (CORE-15). Check: no hand-written doc contains a pasted endpoint list, props table or type definition.
- DOC-4 [target] API entity and input types are defined once in `frontend/src/types/`. API modules and components import those types; do not hand-write a second copy of an API shape (FE-8, FORM-9).
- DOC-5 [target] A change to how a shared component looks or behaves updates its stories in the same change (SB-1).
- DOC-6 [target] JSON API success, pagination, no-content, and error response shapes are documented in one contract and verified by backend contract tests. Frontend API clients and test handlers follow the same contract.
