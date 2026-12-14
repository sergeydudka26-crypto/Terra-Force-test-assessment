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
- [x] Agents must run `./vendor/bin/pint` before completing tasks.
- [x] Agents must ensure all tests pass before suggesting a merge.
- [x] Use AI to review code against the rules in `.agent-configs/core.md`.

## Phase 5: Employee CRUD Remediation
- [x] Align Employee nullable fields between migrations and `EmployeeRequest`.
- [x] Add unique email validation with update-ignore behavior.
- [x] Restrict Employee status to allowed values.
- [x] Validate Manufacturer/Dealer pair compatibility.
- [x] Block deletion for Employees linked to Users.
- [x] Add CRUD, validation, relation, and deletion-protection feature tests.
- [x] Run Pint, Larastan/PHPStan, and PHPUnit.

---
*Last Updated: 2026-12-13*
