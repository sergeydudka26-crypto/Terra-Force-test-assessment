# Laravel API Rules

Status tags: [enforced] tool/CI fails, [convention] review only, [target] desired state,
not yet true everywhere. Follow [target] rules in all new code.

## Controllers and requests

- BE-1 [target] Controllers stay thin: take validated input, call the model or a service, return a Resource. Filter/sort query-building does not live inline in controllers. Use one shared class (for example `App\Support\ListQuery`) configured per resource with a field map (field -> column | relation | count).
- BE-2 [target] One FormRequest per action: `List<Name>Request`, `Store<Name>Request`, `Update<Name>Request` (store and update may share a base class or trait). Do not branch on `isMethod('GET')` inside one request.
- BE-3 [convention] Routes use `Route::apiResource` inside the `v1` group. Non-CRUD actions get explicit routes with a clear verb-style name.

## Responses and errors

- BE-4 [target] Every response goes through an API Resource (`JsonResource` / `Resource::collection`). Do not return models or arrays straight from `response()->json()`. Relations are exposed with `whenLoaded`.
- BE-5 [convention] Status codes: 200 read/update, 201 create, 204 delete, 404 missing (route-model binding), 422 validation, 409 domain conflict.
- BE-6 [target] Domain conflicts (for example deleting a record that is still in use) throw a `DomainConflictException`, rendered once in `bootstrap/app.php` as `{"message": "..."}` with 409. Controllers do not build 409 responses by hand.
- BE-7 [convention] A create, update or delete path must never leak a raw database exception to the client.

## Models and data access

- BE-8 [convention] Models declare `$fillable` explicitly and typed relation methods. Add generics so Larastan understands them, for example `/** @return BelongsTo<Manufacturer, $this> */`.
- BE-9 [convention] Avoid N+1 queries: eager load with `with()` / `withCount()` in list and show paths.
- BE-10 [convention] Writes that touch more than one record or relation run in `DB::transaction`.
- BE-11 [convention] A Service class is for logic that spans several models or is reused. Plain single-model CRUD does not need one.

## Authorization

- BE-12 [convention] Currently all API routes are public (Sanctum is installed but unused). A new route stays consistent with that unless the task says otherwise, and the request's `authorize()` carries a short comment saying why it returns `true`. When auth is introduced, use `auth:sanctum` and policies.

## Types and static analysis

- BE-13 [convention] Every PHP file starts with `declare(strict_types=1);`, including migrations, seeders, factories and tests. Parameter, return and property types are required. [enforced] once `pint.json` enables `declare_strict_types`.
- BE-14 [enforced] PHPStan (Larastan) must pass at the level set in `phpstan.neon` (currently 5, target 6+). Do not lower the level, pass `--level` on the command line, or add `ignoreErrors` without a comment explaining the reason.
