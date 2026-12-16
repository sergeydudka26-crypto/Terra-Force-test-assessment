# Database Rules

- DB-1 [convention] Never edit a committed migration. Add a new one.
- DB-2 [convention] Migrations, seeders and factories start with `declare(strict_types=1);`. Every `down()` reverses its `up()`.
- DB-3 [convention] Every foreign key states its `onDelete` behaviour explicitly. Default for entity relations is `restrictOnDelete()`. Pivot table `dealer_manufacturer` rows are deleted physically. All other domain tables use soft deletes.
- DB-4 [convention] Delete behaviour is decided per relation and kept consistent in three places: the FK rule, the controller guard (409 when blocked), and a test. Where a delete detaches pivot rows instead of blocking, say so in the model's PHPDoc.
- DB-5 [convention] Unique business fields (for example `employees.email`, `cars.vin`) have a database unique index as well as request validation. Unique constraint applies to all records, including soft-deleted ones.
- DB-6 [convention] All domain tables (cars, employees, manufacturers, dealers, users, sales) use `SoftDeletes` except the pivot `dealer_manufacturer` (physical delete). Do not add deleted_at to pivots.
- DB-7 [convention] Add an index on columns used for frequent filters or sorts and on foreign keys that are queried directly. Cars indexed by status, dealer_id, manufacturer_id; sales per the plan (sold_at, dealer_id/sold_at, employee_id/sold_at).
- DB-8 [convention] Pivot tables use singular names in alphabetical order (`dealer_manufacturer`) and a composite unique key on the pair.
- DB-9 [convention] Seeders and factories are deterministic (`fake()->seed()` or fixed data), no `random()`/`inRandomOrder()`. A factory must create consistent graphs (sale.dealer_id = car.dealer_id, car.status = sold).
- DB-10 [convention] Money columns: `decimal(10,2)`, USD; cast `decimal:2`; PHPDoc type string. Use WAL mode and `busy_timeout` (5000ms) for SQLite. Do not use raw SQL specific to SQLite to ensure portability.
