# Backend Testing Rules

Framework: PHPUnit 12 (`php artisan test`). Tests that touch the database use `RefreshDatabase`.

## Structure

- TEST-1: CrudApiTest is split now (P2-8 is not done until it is).
- TEST-2 [target] Build data with model factories, not hand-written inserts. Create missing factories (`Car`, `Dealer`, `Manufacturer`, `Employee`) before writing new tests.
- TEST-3 [convention] Test names describe behaviour: `test_employee_email_must_be_unique`.

## Required cases per endpoint

- TEST-4 [convention] List: pagination shape; each filter field; each sort field; unknown filter or sort key returns 422; `limit` above 100 returns 422.
- TEST-5 [convention] Create: 201 with the Resource structure; 422 for each required, unique, enum and foreign-key rule; pair compatibility where one exists.
- TEST-6 [convention] Show: 200 with structure and loaded relations; 404 for a missing id.
- TEST-7 [convention] Update: 200; 422 cases; saving the record with its own unchanged unique value succeeds; 404.
- TEST-8 [convention] Delete: 204 and the row is gone (`assertDatabaseMissing`, or `assertSoftDeleted` where soft deletes apply); 404; 409 for every blocked relation. Also test the happy-path delete of an entity that HAS a guard (a manufacturer without cars is deleted with 204).
- TEST-9 [convention] Multi-record writes: assert that a failure rolls back (nothing partially saved).

## Quality of tests

- TEST-10 [convention] Assert on response structure (`assertJsonStructure`) and on database state, not on status code alone.
- TEST-11 [convention] Do not mock Eloquent or the database. Mock only external services.
- TEST-12 [convention] A bug fix starts with a test that fails for the right reason.
- TEST-13 [target] Coverage is measured (thresholds in `.agents/rules/00-core.md` CORE-26). Every branch of controller, request and service logic is still exercised by at least one test — coverage thresholds do not replace per-branch assertions.
- TEST-14 [convention] Run the full suite (`php artisan test`) before finishing, not just the new tests.
- TEST-15 [convention] For each route in `php artisan route:list --path=api` there is a 401 test without a token; sales/auth routes included.
- TEST-16 [convention] Sales: tests for each filter, each sort key, unknown key -> 422, `limit` 101 -> 422, relation to a soft-deleted car/dealer/employee still renders.
- TEST-17 [convention] A test must fail if the feature is removed: assert state (assertSoftDeleted, database values, JSON structure), not only the status code.

## File placement and factories

- TEST-18 [convention] New tests are placed in resource files `tests/Feature/<Resource>ApiTest.php`. Existing tests are not rewritten.
- TEST-19 [convention] For Eloquent models of all resources (including Translate) there are factories; tests use them (TEST-2).
- TEST-20 [convention] Artisan commands are tested via `$this->artisan(...)`. Everything that writes to disk runs in a temporary directory (e.g. `app()->useLangPath(<temp dir>)`) which is deleted after the test.
- TEST-21 [convention] A test checks current behaviour. Mismatches with TEST-4/TEST-16 (422 on unknown key, limit) are recorded in the report, not 'fixed' by the test.
