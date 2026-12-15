# Validation Rules

Validation is the contract between the API and the database. Every field below has to
agree with the migration.

## Field rules

- VAL-1 [convention] `nullable` in the request if and only if the column is nullable; otherwise `required`. A required field in the request must be NOT NULL in the migration and vice versa (position, employee_id, engine_volume).
- VAL-2 [convention] Unique columns: `Rule::unique(table, column)->ignore($model)` on update. Test it with the record's own unchanged value.
- VAL-3 [convention] Every foreign key: `integer` + `exists:<table>,<column>`.
- VAL-4 [convention] Related pairs must be validated against the relation table, not just individually. Existing pattern: Rule::exists('dealer_manufacturer', 'manufacturer_id')->where('dealer_id', $this->integer('dealer_id'))

- VAL-5 [convention] (was target) Fields backed by an enum in app/Enums use `Rule::enum(X::class)` (never `'string'`/`Rule::in`) and an enum cast in the model. API-forbidden values use `->except(...)` (CarStatus::Sold).

- VAL-6 [convention] String length limits match the column definition (`string` columns default to 255). Numeric and date rules state bounds (`min`, `after`, `before`) where the domain has them.
- VAL-7 [convention] Array inputs for relations validate both the array and its items (`array`, `*.integer`, `*.distinct`, `*.exists`).

## List endpoints (filter, sort, paginate)

- VAL-8 [convention] Filter and sort keys are whitelisted with `array:key1,key2,...`. Never accept arbitrary column names. This applies to EVERY list request including sales; sort keys come from the same whitelist as the ListQuery field map. Test: unknown key -> 422.
- VAL-9 [convention] Parameters are `filter[field]`, `sort[field]=asc|desc`, `page`, `limit` (1..100, default 10). `per_page` is forbidden. Enum, id and number fields filter by exact match; LIKE only for strings.
- VAL-10 [target] LIKE filters escape `%` and `_` in user input before building the pattern.
- VAL-11 [convention] Filter values for count or id fields are validated as integers with a minimum.
- VAL-12 [convention] On tables with SoftDeletes, `exists` rules add `->whereNull('deleted_at')`; `unique` rules keep deleted rows (default) as DB unique index does.
- VAL-13 [convention] Money: `numeric|decimal:0,2|min:0`; `year` has min and max (current year + 1); VIN: `regex:/^[A-HJ-NPR-Z0-9]{17}$/`.
- VAL-14 [convention] Conditional fields use `Rule::requiredIf` (engine_volume required unless fuel_type = electric).
