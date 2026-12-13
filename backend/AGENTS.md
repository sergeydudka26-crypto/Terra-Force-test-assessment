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
4.  **Analyze:** Run `./vendor/bin/phpstan` (to be installed).

