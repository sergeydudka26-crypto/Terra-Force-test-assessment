# Backend Agent Guide (Laravel API)

Stack: PHP 8.4, Laravel 13, PHPUnit 12, Larastan (PHPStan), Pint, SQLite, Sanctum used (auth:sanctum).
Namespace `App\`. API prefix `/api/v1`, routes in `routes/api.php`.
Planned (not installed yet): Scramble generates the OpenAPI spec (`.agents/rules/api-docs.md`).


Before changing anything under `backend/`, read:

- `.agents/rules/laravel-api.md`
- `.agents/rules/validation.md`
- `.agents/rules/database.md`
- `.agents/rules/api-docs.md`

- `.agents/rules/testing.md`
- `.agents/project/backend.md`

## Feature contract (single source of truth)

A backend feature is one contract spread across these files. Open and check all of them
before editing, and update every one that the change touches:

migration -> model -> FormRequest(s) -> Resource -> controller -> route -> factory/seeder -> tests -> spec export (after Scramble is installed)

Checklist:

- Nullable/required in the migration matches `nullable`/`required` in the request.
- Every unique column has `unique` validation (ignoring the current record on update) and a DB unique index.
- Every foreign key has `exists` validation; related pairs are validated against the pivot or relation table.
- Status/type fields use a backed enum (`Rule::in` only for one-off lists).
- Delete behaviour is decided per relation (blocked with 409, or detached) and matches the FK `onDelete` rule.
- The exported OpenAPI spec reflects the change (`.agents/rules/api-docs.md`; applies once Scramble is installed).

- List endpoints only accept declared filter and sort fields.

## Done means

Run in `backend/`, in this order, and fix failures before finishing:

1. `./vendor/bin/pint`
2. `./vendor/bin/phpstan analyse --no-progress --memory-limit=1G`
3. `php artisan test`
4. Coverage: `php artisan test --coverage` — thresholds per `.agents/rules/00-core.md` CORE-26
5. Report per plan task: clause -> evidence (CORE-16/17)
