# Claude Guidelines

## Project Standards
All development must follow the centralized rules located in:
- `.agent-configs/core.md`
- `.agent-configs/laravel.md`
- `.agent-configs/testing.md`
- `.agent-configs/skills.md`

## Key Commands (Backend)
- Run Tests: `cd backend && php artisan test`
- Fix Linting: `cd backend && ./vendor/bin/pint`
- Static Analysis: `cd backend && ./vendor/bin/phpstan`

Always ensure new code is accompanied by tests and passes static analysis.
