# Project Quality Implementation Plan

This document outlines the steps to implement automated quality checks for the Laravel backend using GitHub Actions and AI agent rules.

## Phase 1: AI Agent Standardization (Completed)
- [x] Created `.agent-configs/` for centralized rules.
- [x] Configured `.clinerules`, `.cursorrules`, and `CLAUDE.md` to reference central rules.
- [x] Updated backend-specific agent guidelines.

## Phase 2: Static Analysis Setup
- [ ] Install Larastan: `composer require larastan/larastan --dev` in `backend/`.
- [ ] Create `backend/phpstan.neon` with Level 5 analysis.
- [ ] Verify local execution: `./vendor/bin/phpstan`.

## Phase 3: Automated Quality Pipeline (GitHub Actions)
- [ ] Create `.github/workflows/quality.yml`.
- [ ] Implement the following jobs:
    - **Linting:** Run `Laravel Pint` to ensure code style compliance.
    - **Static Analysis:** Run `PHPStan/Larastan` to catch type errors.
    - **Tests:** Run `PHPUnit` suite.
- [ ] Ensure the pipeline triggers on all Pull Requests to `main` or `develop`.

## Phase 4: Developer Workflow
- [ ] Agents must run `./vendor/bin/pint` before completing tasks.
- [ ] Agents must ensure all tests pass before suggesting a merge.
- [ ] Use AI to review code against the rules in `.agent-configs/core.md`.

---
*Last Updated: 2026-12-13*
