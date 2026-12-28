# Commands

Run from the stated directory.

## Root

- Install everything: `npm run setup`
- Run both apps: `npm run dev` (frontend :3000, API :8000)
- Migrate / seed: `npm run db:migrate`, `npm run db:seed`

## Backend (`backend/`)

- Tests: `php artisan test`
- Coverage: `XDEBUG_MODE=coverage php artisan test --coverage` (Xdebug) or `php artisan test --coverage` (PCOV). With threshold: `php artisan test --coverage --min=<N>`. HTML report: `php artisan test --coverage-html=coverage-report`.
- Style check: `./vendor/bin/pint --test` (fix with `./vendor/bin/pint`)
- Static analysis: `./vendor/bin/phpstan analyse --no-progress --memory-limit=1G`
- Clear caches: `php artisan optimize:clear`

PHPStan level comes from `backend/phpstan.neon`. Do not pass `--level` on the command line.

## Frontend (`frontend/`)

- Lint: `npm run lint`
- Typecheck: `npx tsc --noEmit`
- Format check: `npm run format:check`
- Tests: `npm run test:coverage`
- Coverage: `npm run test:coverage` — скрипт существует; порог в CI — [target].
- Build: `npm run build`
- Dev server: `npm run dev`

