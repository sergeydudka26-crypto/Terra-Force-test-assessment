# Laravel & PHP Standards

## Environment
- PHP Version: 8.4+
- Laravel Version: 13.x

## Coding Standards
- **Strict Typing:** Every PHP file must start with `declare(strict_types=1);`.
- **Naming Conventions:** 
    - Controllers: PascalCase (e.g., `UserController.php`).
    - Models: PascalCase, singular (e.g., `Post.php`).
    - Tables: snake_case, plural (e.g., `posts`).
    - Variables/Properties: camelCase.
- **Laravel Best Practices:**
    - Use **FormRequests** for validation.
    - Use **Resources** for API responses.
    - Use **Service Classes** for complex business logic. Keep Controllers thin.
    - Use **Eloquent Relationships** instead of manual joins where possible.
    - Use **Enums** for status/type fields.

## Static Analysis & Linting
- Code must pass **Larastan/PHPStan** Level 5 (aiming for Level 9).
- Use **Laravel Pint** for code style. Standard is Laravel (PSR-12 based).

## Schema and Validation Contract
- Every database field must have an explicitly consistent Laravel validation rule. A nullable database column must use `nullable` in requests; a required database column must use `required`.
- Every unique database field must use Laravel `unique` validation. Update validation must ignore the current record.
- Every foreign key must use `exists:<table>,<column>` validation.
- If a foreign key pair must be semantically compatible, validate the pair against the pivot or relation table.
- Status, role, type, and enum-like fields must use `Rule::in(...)` or a backed enum, never unrestricted strings.
- Verify delete behavior against every direct and indirect relation. Use soft deletes where configured and return `409` when deletion is blocked by a domain constraint.
- Wrap create/update operations that modify multiple records or relationships in database transactions.
- For filter and sort input, allow only explicitly declared fields. Do not dynamically accept arbitrary table column names.
- Add `declare(strict_types=1);` to every PHP file, including migrations and seeders.
