# Agent Guidelines (Backend)

Please refer to the root agent configurations for comprehensive rules:
- `../.agent-configs/core.md`
- `../.agent-configs/laravel.md`
- `../.agent-configs/testing.md`
- `../.agent-configs/skills.md`

## Backend Specifics
- **Namespace:** `App\`
- **PHP Version:** 8.4+
- **Laravel Version:** 13+
- **Database:** SQLite (default for testing)

Always run `vendor/bin/pint` and `php artisan test` before completing tasks.

## Feature Completeness Checklist
- Review migrations, models, FormRequests, controllers, seeders, routes, and tests together.
- Match nullable/required fields exactly between migrations and validation.
- Add `unique` validation for unique fields and ignore the current record during update.
- Validate foreign keys and relation/pivot compatibility.
- Use enums or explicit allowed values for status/type fields.
- Test delete protection and soft deletes.

