# Backend

Laravel 13 REST API for authentication, users, cars, dealers, employees, manufacturers, sales, and translations.

## Requirements

- PHP 8.4+
- Composer
- PHP SQLite extension (`pdo_sqlite`)

## Setup

From the project root, install all project dependencies:

```powershell
npm run setup
```

For first-time local setup, create `.env` and the SQLite database if they do not exist:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
New-Item -ItemType File -Path database\database.sqlite -Force
php artisan key:generate
php artisan migrate --seed
php artisan app:build-lang
```

If setup has already been completed, do not rerun seeders against a database containing data unless that is intended. The root `npm run setup` command performs the project-level setup.

## Run

From the project root:

```powershell
npm run dev:backend
```

Or from this directory:

```powershell
composer run dev
```

## API

Base URL: `http://127.0.0.1:8000/api/v1`

| Resource      | Endpoint         |
| ------------- | ---------------- |
| Authentication | `/auth/login`, `/auth/logout`, `/auth/me` |
| Users         | `/users`         |
| Cars          | `/cars`          |
| Dealers       | `/dealers`       |
| Employees     | `/employees`    |
| Manufacturers | `/manufacturers` |
| Sales         | `/sales` (read-only) |
| Translations  | `/translates`    |

Resource endpoints use JSON Resources. Successful resource responses use a `data` field; paginated collections also include `links` and `meta`. JSON errors use `message` and may include field-level `errors`. Delete and logout success responses return HTTP 204 without a body.

List endpoints support pagination, filtering, and sorting through the validated query parameters `page`, `limit`, `filter[field]`, and `sort[field]`. Except for login, API routes require a Sanctum bearer token.

## Tests

From this directory:

```powershell
php artisan test
```

## Database commands

Apply new migrations:

```powershell
php artisan migrate
```

Build backend and frontend language files from seeded translation records:

```powershell
php artisan app:build-lang
```

Seed sample data:

```powershell
php artisan db:seed
```

The current seeder is intended for initial sample data; avoid running it repeatedly against the same database.
