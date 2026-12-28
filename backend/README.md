# Terra Force: Backend

Laravel 13 REST API for authentication, users, manufacturers, dealers, cars, employees, sales and translations.

## Requirements

- PHP 8.4+ with `pdo_sqlite`, `mbstring`, `curl`, `zip`, `dom`, `libxml`, `pcntl`
- Composer 2

## Setup

From the project root, `npm run setup` prepares the backend together with the frontend. To set up only the backend:

```bash
composer install
cp .env.example .env              # on Windows: copy .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan app:build-lang
php artisan serve
```

The API is served at http://127.0.0.1:8000/api/v1.

## Commands

| Command                                          | Purpose                                                                           |
| ------------------------------------------------ | --------------------------------------------------------------------------------- |
| `php artisan test`                               | Run feature tests                                                                 |
| `php artisan test --coverage --min=70`           | Run tests with the coverage gate (needs PCOV or Xdebug)                           |
| `./vendor/bin/pint --test`                       | Check code style (`./vendor/bin/pint` fixes it). On Windows use `vendor\bin\pint` |
| `./vendor/bin/phpstan analyse --memory-limit=1G` | Static analysis with Larastan, level 6                                            |
| `php artisan app:build-lang`                     | Regenerate translation files for backend and frontend                             |
| `php artisan migrate:fresh --seed`               | Reset the database and seed sample data                                           |

## Project layout

```text
app/
  Enums/              Canonical enums, including App\Enums\Language (locale registry)
  Exceptions/         DomainConflictException, rendered as HTTP 409 in bootstrap/app.php
  Http/Controllers/   Endpoint orchestration
  Http/Requests/      Input validation (FormRequest classes)
  Http/Resources/     JSON serialization (API Resources)
  Models/             Eloquent models and relations
  Support/            ListQuery: whitelisted filters, sorting and pagination
routes/api.php        Versioned routes under /api/v1
tests/Feature/        API tests per resource and the response contract test
```

## Conventions

- Every successful response goes through an API Resource.
- Validation lives in FormRequest classes, not in controllers.
- Filter and sort fields are whitelisted in the controller and applied through `ListQuery`.
- Responses: `{ "data": ... }`; paginated lists add `links` and `meta`; errors use `message` and optional `errors`; no-content responses return 204.
- Every PHP file declares `strict_types`, enforced by Pint.

## Authentication

Laravel Sanctum API tokens.

1. `POST /api/v1/auth/login` with `email` and `password`.
2. Take `data.access_token` from the response.
3. Send it on every protected request: `Authorization: Bearer <token>`.

Local sample account after seeding: `test@gmail.com` / `12345678`. Development only.

## Endpoints

All routes are under `/api/v1`. Only the login route is public.

| Method      | Path                    | Description                         |
| ----------- | ----------------------- | ----------------------------------- |
| POST        | `/auth/login`           | Log in and receive a token          |
| POST        | `/auth/logout`          | Revoke the current token            |
| GET         | `/auth/me`              | Current user                        |
| apiResource | `/users`                | Users CRUD                          |
| apiResource | `/manufacturers`        | Manufacturers CRUD                  |
| apiResource | `/dealers`              | Dealers CRUD                        |
| apiResource | `/cars`                 | Cars CRUD, with filters and sorting |
| apiResource | `/employees`            | Employees CRUD                      |
| GET         | `/sales`, `/sales/{id}` | Sales list and details (read-only)  |
| apiResource | `/translates`           | Translation entries CRUD            |

`apiResource` means the standard index, show, store, update and destroy actions.

### Cars list

`GET /api/v1/cars` supports:

- Filters: `model`, `color`, `vin`, `status`, `manufacturer`, `dealer`
- Sorting: `id`, `model`, `year`, `price`
- Pagination: `page`, `limit`

Filters and sorts outside the whitelist are rejected.

## Environment

`.env.example` documents every variable. SQLite is the default, and the database file `database/database.sqlite` is ignored by git.

## Tests

Feature tests live in `tests/Feature/`, one file per resource. `ApiResponseContractTest` checks the response shapes. Run `php artisan test` from this folder or `npm run backend-test` from the root.
