# Database Rules

- DB-1 [convention] Never edit a committed migration. Add a new one (as done for restricting car deletes).
- DB-2 [convention] Migrations, seeders and factories start with `declare(strict_types=1);`. Every `down()` reverses its `up()`.
- DB-3 [convention] Every foreign key states its `onDelete` behaviour explicitly. Default for entity relations is `restrictOnDelete()`. `cascadeOnDelete()` is for pivot rows or owned child records only, and needs a reason in the PR.
- DB-4 [convention] Delete behaviour is decided per relation and kept consistent in three places: the FK rule, the controller guard (409 when blocked), and a test. Where a delete detaches pivot rows instead of blocking, say so in the model's PHPDoc.
- DB-5 [convention] Unique business fields (for example `employees.email`) have a database unique index as well as request validation.
- DB-6 [convention] All domain tables use SoftDeletes except the pivot `dealer_manufacturer` (physical delete). Do not add deleted_at to pivots.
- DB-7 [convention] Add an index on columns used for frequent filters or sorts and on foreign keys that are queried directly. Cars indexed by status, dealer_id, manufacturer_id; sales per the plan.
- DB-8 [convention] Pivot tables use singular names in alphabetical order (`dealer_manufacturer`) and a composite unique key on the pair.
- DB-9 [convention] Seeders and factories are deterministic (`fake()->seed()` or fixed data), no `random()`/`inRandomOrder()`. No generated data dumps over 200 lines; use factories with states. A factory must create consistent graphs (sale.dealer_id = car.dealer_id, car.status = sold).
- DB-10 [convention] Money columns: decimal(10,2); cast `decimal:2`; PHPDoc type string.
