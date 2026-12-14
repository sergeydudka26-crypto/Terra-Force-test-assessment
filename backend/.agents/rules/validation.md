# Validation Rules

Validation is the contract between the API and the database. Every field below has to
agree with the migration.

## Field rules

- VAL-1 [convention] `nullable` in the request if and only if the column is nullable; otherwise `required`.
- VAL-2 [convention] Unique columns: `Rule::unique(table, column)->ignore($model)` on update. Test it with the record's own unchanged value.
- VAL-3 [convention] Every foreign key: `integer` + `exists:<table>,<column>`.
- VAL-4 [convention] Related pairs must be validated against the relation table, not just individually. Existing pattern:

        Rule::exists('dealer_manufacturer', 'manufacturer_id')
            ->where('dealer_id', $this->integer('dealer_id'))

- VAL-5 [target] Status, role and type fields use a backed enum with `Rule::enum(...)`. `Rule::in([...])` is acceptable only for a one-off value list that is not reused. Existing `Employee.status` is a candidate to migrate.
- VAL-6 [convention] String length limits match the column definition (`string` columns default to 255). Numeric and date rules state bounds (`min`, `after`, `before`) where the domain has them.
- VAL-7 [convention] Array inputs for relations validate both the array and its items (`array`, `*.integer`, `*.distinct`, `*.exists`).

## List endpoints (filter, sort, paginate)

- VAL-8 [convention] Filter and sort keys are whitelisted with `array:key1,key2,...`. Never accept arbitrary column names.
- VAL-9 [convention] Standard parameters: `sort.*` in `asc,desc`; `page` integer min 1; `limit` integer min 1, max 100.
- VAL-10 [target] LIKE filters escape `%` and `_` in user input before building the pattern.
- VAL-11 [convention] Filter values for count or id fields are validated as integers with a minimum.
