# Backend Project Map

Laravel 13 API, namespace `App\`, base prefix `/api/v1`.

## Request and response flow

`routes/api.php` groups versioned routes. Authentication is handled by
`AuthController`; protected routes use Sanctum. `SetLocale` selects the locale from
`Accept-Language`. Resource routes validate input through FormRequests, call
controllers, and serialize domain objects through JSON Resources.

Single-resource success responses use `{ "data": object }`. Paginated lists use
`data`, `links`, and `meta`. Delete and logout return 204 with no body. JSON errors
use `message` and may include validation `errors`. Central exception rendering is
configured in `bootstrap/app.php`.

## Main modules

- Controllers and Requests: `app/Http/Controllers/` and `app/Http/Requests/`.
- Serialization: `app/Http/Resources/`.
- Models: User, Employee, Dealer, Manufacturer, Car, Sale, Translate, and the
  DealerManufacturer pivot in `app/Models/`.
- Domain enums: car attributes, employee status, service, and locale in
  `app/Enums/`.
- Query support: `app/Support/ListQuery.php` validates and applies configured
  filters, sorts, and pagination.
- Commands: `app/Console/Commands/BuildLang.php` generates translations and the
  frontend locale registry.
- Persistence: migrations, factories, and seeders live under `database/`.

There is no general service layer. Cross-record writes use transactions; domain
conflicts are surfaced through `DomainConflictException`.

## Verification

Feature API tests live in `tests/Feature/`; command tests include translation
generation. Read `backend/AGENTS.md` and all files in `backend/.agents/rules/`
before changing backend code.
