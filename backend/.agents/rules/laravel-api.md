# Laravel API Rules

Status tags ([enforced], [convention], [target]) are defined in `.agents/rules/00-core.md` at the repo root.
Follow [target] rules in all new code.

## Controllers and requests

- BE-1 [convention] Controllers stay thin: take validated input, call the model or a service, return a Resource. Filter, sort and pagination are built only by `App\Support\ListQuery`, configured per resource with a field map (field -> column | relation | count). Hand-written `foreach ($input['filter'] ...)` in a controller is forbidden. When `ListQuery` changes, every list controller is migrated in the same change.
- BE-2 [target] One FormRequest per action: `List<Name>Request`, `Store<Name>Request`, `Update<Name>Request` (store and update may share a base class or trait). Do not branch on `isMethod('GET')` inside one request. One task migrates ALL resources, not just one.
- BE-3 [convention] Routes use `Route::apiResource` inside the `v1` group. Non-CRUD actions get explicit routes with a clear verb-style name.

## Responses and errors

- BE-4 [convention] Every response goes through an API Resource (`JsonResource` / `Resource::collection`), including `users` and `auth/me`. Do not return models or arrays straight from `response()->json()`. Each entity has a full `<Name>Resource` (every field the UI needs) and may have a compact `<Name>SummaryResource` for nesting. Relations are exposed with `whenLoaded`.
- BE-5 [convention] Status codes: 200 read/update, 201 create, 204 delete, 401 no token, 404 missing (route-model binding), 422 validation, 409 domain conflict.
- BE-6 [convention] Domain conflicts (for example deleting a record that is still in use) are raised with `throw new DomainConflictException(...)`, rendered once in `bootstrap/app.php` as `{"message": "..."}` with 409. Controllers never build a 409 response by hand.
- BE-7 [convention] A create, update or delete path must never leak a raw database exception to the client.

## Models and data access

- BE-8 [convention] Models declare `$fillable` explicitly, casts (enum, `decimal:2`, dates) and typed relation methods with generics so Larastan understands them, written exactly as `/** @return BelongsTo<Manufacturer, $this> */`. Every relation has generics, including `User::employee()`. Do not put a missing-generics error into the PHPStan baseline.
- BE-9 [convention] Avoid N+1 queries: eager load with `with()` / `withCount()` in list and show paths.
- BE-10 [convention] Writes that touch more than one record or relation run in `DB::transaction`.
- BE-11 [convention] A Service class is for logic that spans several models or is reused. Plain single-model CRUD does not need one.
- BE-15 [convention] A relation method must point to existing tables and columns. When a column or table is dropped, delete the relations that use it and every call to them (guards, resources, seeders, tests). Check with `grep -rn "<relationName>" app database tests`.

## Authorization and authentication

- BE-12 [convention] All routes except `POST auth/login` live inside the `auth:sanctum` group. A new route goes into that group. There are no roles: any authenticated user may do anything. A request's `authorize()` returns `true` with a short comment saying so (for example `// No roles: any authenticated user`).
- BE-16 [convention] The login route has the `throttle` middleware. Validation and auth messages come from `lang/` (publish with `php artisan lang:publish`), never a raw translation key. Locale is chosen from `Accept-Language` (en, uk, ru; default en).

## Types and static analysis

- BE-13 [enforced] Every PHP file starts with `declare(strict_types=1);`, including migrations, seeders, factories and tests. Parameter, return and property types are required. Enforced by `pint.json` (`declare_strict_types`).
- BE-14 [enforced] PHPStan (Larastan) must pass at the level set in `phpstan.neon` (currently 6). Do not lower the level, pass `--level` on the command line, or add `ignoreErrors` without a comment explaining the reason. The baseline may only shrink: never add entries to `phpstan-baseline.neon`.
