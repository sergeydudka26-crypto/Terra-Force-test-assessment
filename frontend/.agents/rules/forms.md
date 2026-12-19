# Form Rules

- FORM-1 [convention] Forms use react-hook-form.
- FORM-2 [target] Validation uses one Zod schema per resource in `src/features/<resource>/schema.ts` through `@hookform/resolvers/zod` (not installed yet; pre-approved). The schema mirrors the backend FormRequest: required fields, length limits, allowed values.
- FORM-3 [convention] A form exposes every field the backend accepts for that resource. If a field is left out on purpose, say why in a comment. (Example of the failure: the Dealer form had no Manufacturer dropdown although the API requires `manufacturer_id`.)
- FORM-4 [target] Server 422 errors are mapped onto fields with `setError`. Errors that belong to no field show in a form-level message. Never use `alert()`.
- FORM-5 [convention] The submit button is disabled while `formState.isSubmitting`. On success: invalidate queries (DATA-3), then navigate.
- FORM-6 [convention] Required relation fields start empty, not `0`. Selects have a placeholder option and show an empty-state message when there are no options.
- FORM-7 [convention] Every input has a visible `<label>` (or `aria-label`), the right `type`/`autoComplete`, and its error text is linked with `aria-describedby`.
- FORM-8 [convention] Many-to-many fields follow what the backend requires (see its FormRequest); do not guess whether an empty selection is allowed.

## Match the API contract

- FORM-9 [convention] Before you build or edit a form, open the backend `FormRequest` and list every key in its POST/PUT `rules()`. Every `required` key is a visible field, or is set from a constant explained in a comment. Put the list next to the form's fields in your report. Once the generated API types exist (DOC-2), take the field list from them first; this manual check stays for rules the spec cannot express. Seen: the Car form lacked `engine_volume`, `status`, `transmission`, `drive_type`, `fuel_type`, `body_type`, `trim_level` and `condition`; the Employee form lacked `status` and `dealer_id`. Neither could submit successfully.
- FORM-10 [convention] Match the API's value shape, not only its keys. Array rules (`array`, `*.integer`) use a multi-select and send an array of numbers. Enum fields use a select whose options live in one options module per resource (`src/features/<resource>/options.ts`, FE-3) with the exact values of the backend enum in `backend/app/Enums`. A single select never feeds an array field. Seen: Manufacturer create used a single select for `dealer_id`, which the API requires as an array.
- FORM-11 [convention] `type="number"` inputs yield strings. Register them so the runtime value is a number (`valueAsNumber`, or Zod `z.coerce.number()`), and keep an empty input as a validation error, not `0` or `""`. The input type (FE-8) must be true at runtime. Money is the exception: the API returns it as a two-decimal string (BE-17), so keep it a string in the form and format it with `Intl.NumberFormat` for display. Seen: `year` and `salary` were typed `number` but submitted as strings.
- FORM-12 [convention] Dependent fields follow the backend's dependency. The API accepts a car's `manufacturer_id` only if that manufacturer is linked to the chosen dealer (VAL-4), so the Manufacturer options are the selected dealer's manufacturers and reset when the dealer changes.
- FORM-13 [convention] The request body is the parsed form values, not the loaded entity. Build edit defaults with an explicit `toFormValues(entity)` mapper; never send `id`, nested relations (`manufacturer`, `dealer`, `dealers`, `manufacturers`) or read-only counts. Seen: Car edit passed `values: car` and Dealer edit spread the whole entity into the form.
- FORM-14 [convention] A prop that says `required` must be enforced. Required-ness comes from the schema (FORM-2) or `rules`, and the shared field components render the asterisk from the same source. Seen: `FormMultiSelectField` accepted `required` and never used it, so Dealer create with no manufacturers reached the API.

