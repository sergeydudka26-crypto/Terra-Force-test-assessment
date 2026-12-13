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
