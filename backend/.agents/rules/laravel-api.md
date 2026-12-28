# Laravel API Rules

Status tags ([enforced], [convention], [target]) are defined in `.agents/rules/00-core.md` at the repo root.
Follow [target] rules in all new code.

## Controllers and requests

- BE-1 [convention] Controllers stay thin: take validated input, call the model or a service, return a Resource. Filter, sort and pagination are built only by `App\Support\ListQuery`, configured per resource with a field map (field -> column | relation | count). Hand-written `foreach ($input['filter'] ...)` in a controller is forbidden. When `ListQuery` changes, every list controller is migrated in the same change.
- BE-2 [target] One FormRequest per action: `List<Name>Request`, `Store<Name>Request`, `Update<Name>Request` (store and update may share a base class or trait). Do not branch on `isMethod('GET')` inside one request. Scramble reads `rules()` per FormRequest, so this also keeps the API docs correct (API-2).
- BE-3 [convention] Routes use `Route::apiResource` inside the `v1` group. Non-CRUD actions get explicit routes with a clear verb-style name.

## Responses and errors

- BE-4 [convention] Every response goes through an API Resource (`JsonResource` / `Resource::collection`), including `users` and `auth/me`. Do not return models or arrays straight from `response()->json()`. Each entity has a full `<Name>Resource` (every field the UI needs) and may have a compact `<Name>SummaryResource` for nesting. Relations are exposed with `whenLoaded`. The API docs are generated from the Resource (API-1).
- BE-5 [convention] Status codes: 200 read/update, 201 create, 204 delete, 401 no token, 404 missing (route-model binding), 422 validation, 409 domain conflict.
- BE-6 [convention] Domain conflicts (for example deleting a record that is still in use) are raised with `throw new DomainConflictException(...)`, rendered once in `bootstrap/app.php` as `{"message": "..."}` with 409. Controllers never build a 409 response by hand.
- BE-7 [convention] A create, update or delete path must never leak a raw database exception to the client.
- BE-17 [convention] Money in JSON is returned as a string with two decimal places (e.g., `"25990.00"`).

## Models and data access

- BE-8 [convention] Models declare `$fillable` explicitly, casts (enum, `decimal:2`, dates) and typed relation methods with generics so Larastan understands them, written exactly as `/** @return BelongsTo<Manufacturer, $this> */`. Every relation has generics, including `User::employee()`.
- BE-9 [convention] Avoid N+1 queries: eager load with `with()` / `withCount()` in list and show paths.
- BE-10 [convention] Writes that touch more than one record or relation run in `DB::transaction`.
- BE-11 [convention] A Service class is for logic that spans several models or is reused. Plain single-model CRUD does not need one.
- BE-15 [convention] A relation method must point to existing tables and columns. When a column or table is dropped, delete the relations that use it.

## Authorization and authentication

- BE-12 [convention] All routes except `POST auth/login` live inside the `auth:sanctum` group. A new route goes into that group. There are no roles: any authenticated user may do anything.
- BE-16 [convention] Login has one rate-limiting implementation (middleware or controller limiter), configured and tested together; do not layer two independent limits. Validation and auth messages come from `lang/` (publish with `php artisan lang:publish`). Locale is chosen from `Accept-Language` using the supported locales in `App\Enums\Language` (default en).

## Types and static analysis

- BE-13 [enforced] Every PHP file starts with `declare(strict_types=1);`. Parameter, return and property types are required. Enforced by `pint.json`.
- BE-14 [enforced] PHPStan (Larastan) must pass at the level set in `phpstan.neon` (currently 6). The baseline may only shrink.
- BE-19 [enforced] PHPStan (Larastan) at level 6:
  - Every method returning `array` has PHPDoc with value types (for example `rules(): @return array<string, array<int, mixed>>`, `toArray(): @return array<string, mixed>`); array parameters are typed with `@param`.
  - In `JsonResource` fields are read via `$this->resource->field` (as in `CarResource`); `$this->field` is forbidden; models describe their fields via `@property`.
  - Every model using the `HasFactory` trait has `/** @use HasFactory<XFactory> */` and an existing factory; if the factory is unused, the trait is not connected (CORE-17).
  - `auth()` is never null: write `auth()->id()`, not `auth()?->id()`.
  - `phpstan-baseline.neon` only shrinks; new errors are never added to it.

- BE-20 [target] Every successful JSON API response follows the documented response contract: resource payloads use `data`; paginated collections use `data`, `links`, and `meta`; endpoints with no response body use 204. Errors use `message` and may include field `errors`. Do not return models or ad hoc JSON from controllers. Contract tests cover resource, collection, auth, validation, not-found, forbidden, and domain-conflict responses.

- BE-21 [convention] Authentication is not authorization. Any action-specific restriction (for example, preventing self-deletion) is explicit in code and has a test for both the allowed and forbidden path. Do not assume roles or ownership rules that the project has not defined.

- BE-22 [convention] A Resource includes every response field and loaded relation required by its consumers. When replacing direct model serialization, preserve the existing public fields unless an intentional API-contract change is documented and tested.
