# Backend Architecture

Terra Force's backend is a Laravel 13 JSON API. Stack-specific instructions are in
`backend/AGENTS.md`; this file is the short cross-project map.

- Entry points: `routes/api.php` defines `/api/v1`; protected resources use Sanctum.
- Request flow: routes -> FormRequests -> controllers -> Eloquent models and
  `App\Support\ListQuery` -> JSON Resources.
- Controllers: `backend/app/Http/Controllers/` contains auth and resource
  controllers. `DomainConflictException` is rendered centrally as HTTP 409.
- Validation: `backend/app/Http/Requests/` defines input and list-query rules.
- Serialization: `backend/app/Http/Resources/` owns API response fields. Success
  resources are under `data`; paginated collections include `links` and `meta`.
- Domain: `backend/app/Models/` contains User, Employee, Dealer, Manufacturer,
  Car, Sale, Translate, and the DealerManufacturer pivot. Domain values live in
  `backend/app/Enums/`.
- Storage: schema changes are in `backend/database/migrations/`; factories and
  seeders are in the sibling directories.
- Localization: `App\Enums\Language` is the canonical locale registry.
  `app:build-lang` reads translation records and generates backend language files,
  frontend JSON messages, and the frontend locale module.
- Tests: `backend/tests/Feature/` covers API behavior and artisan commands;
  `backend/tests/Unit/` contains unit tests.

There is currently no general service layer: controllers use Eloquent directly for
single-resource work and transactions for multi-record writes.
