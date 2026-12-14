# Testing Standards

## General Rules
- **TDD Preferred:** Write tests before or alongside implementation.
- **Framework:** PHPUnit (current project uses PHPUnit as seen in `composer.json`).
- **Coverage:** Aim for 100% coverage on business logic and critical paths.

## Test Types
- **Feature Tests:** Test HTTP endpoints, console commands, and high-level integration.
- **Unit Tests:** Test isolated logic in Services, Helpers, or Value Objects.

## Guidelines
- Use `RefreshDatabase` trait for tests that touch the DB.
- Use `Faker` for generating test data.
- Mock external services using Laravel's built-in mocking tools.
- Test names should be descriptive (e.g., `test_user_cannot_access_admin_panel`).

## CRUD Feature Test Requirements
- Every new or changed CRUD API must have feature tests for list, create, show, update, and delete.
- Test success responses and critical error responses: `422` validation, `404` missing resources, and `409` blocked deletion.
- Test unique fields on create and update, including updating the record with its own unchanged unique value.
- Test every required/nullable field contract and every foreign-key existence rule.
- Test relation/pivot compatibility when records must be semantically linked.
- Test transactions and soft-delete behavior when applicable.
- Do not treat a controller implementation as complete while it has no feature tests.
