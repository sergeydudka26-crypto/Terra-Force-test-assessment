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
