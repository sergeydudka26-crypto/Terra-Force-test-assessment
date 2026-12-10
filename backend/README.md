# Backend

Laravel 13 REST API for cars, dealers, and manufacturers.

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
| Cars          | `/cars`          |
| Dealers       | `/dealers`       |
| Manufacturers | `/manufacturers` |

The API provides standard resource endpoints, pagination, filtering, and sorting.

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

Seed sample data:

```powershell
php artisan db:seed
```

The current seeder is intended for initial sample data; avoid running it repeatedly against the same database.
