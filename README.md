# Terra Force

A full-stack car inventory application with a Laravel API and a Next.js frontend.

## Project structure

- `backend/` — Laravel 13 REST API
- `frontend/` — Next.js application
- `package.json` — root scripts for installing dependencies and running both apps

## Requirements

- PHP 8.4+
- Composer
- Node.js and npm
- PHP SQLite extension (`pdo_sqlite`)

## Install dependencies

Run from the project root:

```powershell
npm run setup
```

This installs root npm tools, backend Composer dependencies, and frontend npm dependencies.

## Run the application

From the project root:

```powershell
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://127.0.0.1:8000/api/v1

## Environment Variables

Copy `.env.example` to `.env` in the `backend/` directory and configure it if necessary (SQLite is configured by default).

## Account details

After running the database seeder (via `php artisan migrate --seed` inside the `backend/` folder), you can use the following account to log in:

- **Email**: `lukas.bauer@autohaus-koenig.de`
- **Password**: `password`
