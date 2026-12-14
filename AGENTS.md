## How rules are organised

Rules are layered. Load only what the task needs.

| Layer     | Files                                                              | When                           |
| --------- | ------------------------------------------------------------------ | ------------------------------ |
| Always    | this file, `.agents/rules/00-core.md`, `.agents/rules/commands.md` | every task                     |
| Backend   | `backend/AGENTS.md` + `backend/.agents/rules/*.md`                 | any change under `backend/`    |
| Frontend  | `frontend/AGENTS.md` + `frontend/.agents/rules/*.md`               | any change under `frontend/`   |
| Playbooks | `.agents/rules/playbooks/*.md`                                     | task matches the playbook name |

The nearest `AGENTS.md` to the file you are editing wins on conflicts.
Shared rules live in the root `.agents/rules/`, stack rules in `<stack>/.agents/rules/`.
Never edit generated copies in `.cursor/rules/` or `.clinerules/`; run `npm run rules:sync` instead.
