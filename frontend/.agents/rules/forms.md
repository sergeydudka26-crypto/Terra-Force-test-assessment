# Form Rules

- FORM-1 [convention] Forms use react-hook-form.
- FORM-2 [target] Validation uses one Zod schema per resource in `src/features/<resource>/schema.ts` through `@hookform/resolvers/zod` (not installed yet; pre-approved). The schema mirrors the backend FormRequest: required fields, length limits, allowed values.
- FORM-3 [convention] A form exposes every field the backend accepts for that resource. If a field is left out on purpose, say why in a comment. (Example of the failure: the Dealer form had no Manufacturer dropdown although the API requires `manufacturer_id`.)
- FORM-4 [target] Server 422 errors are mapped onto fields with `setError`. Errors that belong to no field show in a form-level message. Never use `alert()`.
- FORM-5 [convention] The submit button is disabled while `formState.isSubmitting`. On success: invalidate queries (DATA-3), then navigate.
- FORM-6 [convention] Required relation fields start empty, not `0`. Selects have a placeholder option and show an empty-state message when there are no options.
- FORM-7 [convention] Every input has a visible `<label>` (or `aria-label`), the right `type`/`autoComplete`, and its error text is linked with `aria-describedby`.
- FORM-8 [convention] Many-to-many fields follow what the backend requires (see its FormRequest); do not guess whether an empty selection is allowed.
