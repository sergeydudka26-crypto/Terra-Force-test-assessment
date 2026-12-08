# Terra Force

A full-stack car inventory application with a Laravel API and a Next.js frontend.

## Project structure

- `backend/` — Laravel 13 REST API
- `frontend/` — Next.js application
- `package.json` — root scripts for installing dependencies and running both apps

## Requirements

- PHP 8.3+
- Composer
- Node.js and npm
- PHP SQLite extension (`pdo_sqlite`)

## Install dependencies

Run from the project root:

```powershell
npm run setup
```

This installs root npm tools, backend Composer dependencies, and frontend npm dependencies.

## First-time backend setup

The SQLite database and `.env` file are local and are not committed. From the project root, run:

```powershell
if (!(Test-Path .\backend\.env)) {
    Copy-Item .\backend\.env.example .\backend\.env
}

if (!(Test-Path .\backend\database\database.sqlite)) {
    New-Item -ItemType File .\backend\database\database.sqlite | Out-Null
}
```

Generate the application key only if `APP_KEY` is empty in `backend/.env`:

```powershell
php .\backend\artisan key:generate
```

Create the schema and add sample data:

```powershell
php .\backend\artisan migrate --seed
```

## Run the application

From the project root:

```powershell
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://127.0.0.1:8000/api/v1

## Database

Commit migrations and seeders, not the local SQLite database. To apply new migrations:

```powershell
php .\backend\artisan migrate
```

`migrate:fresh` deletes existing tables and data. Use it only when you intend to reset your local database.