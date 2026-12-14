# Agent Rules & Guidelines (Backend)

Refer to root configs for core rules:
- `../.agent-configs/core.md`
- `../.agent-configs/laravel.md`
- `../.agent-configs/testing.md`
- `../.agent-configs/skills.md`

## Quality Check Workflow
1.  **Code:** Write features in `app/`.
2.  **Test:** Write tests in `tests/`. Run `./vendor/bin/phpunit`.
3.  **Lint:** Run `./vendor/bin/pint`.
4.  **Analyze:** Run `./vendor/bin/phpstan analyse --no-progress --memory-limit=1G`.

## Feature Completeness Checklist
- Compare migrations, models, FormRequests, controllers, seeders, routes, and tests as one contract.
- Verify nullable/required fields match the database.
- Verify unique fields and update-ignore behavior.
- Verify foreign keys and pair/pivot constraints.
- Verify status/type enums or allowed values.
- Verify delete protection and soft-delete behavior.
- Do not finish until the full PHPUnit suite passes.

