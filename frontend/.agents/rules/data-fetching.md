# Data Fetching Rules

## Server state

- DATA-1 [target] Server state uses TanStack Query (`@tanstack/react-query`, not installed yet; adding it is pre-approved). The provider is a client `Providers` component rendered from `app/layout.tsx`.
- DATA-2 [target] Query keys come from one key factory per resource (`carKeys.list(params)`, `carKeys.detail(id)`). No inline key arrays.
- DATA-3 [target] Every mutation invalidates the queries it affects: the resource's list and detail, plus related resources (deleting or editing a manufacturer also invalidates dealer lists and options). A screen must never need a manual reload to show its own change.
- DATA-4 [convention] No data fetching in `useEffect` plus `useState`. Use queries.

## API layer

- DATA-5 [target] One generic `createResource<T, TInput>(path)` client lives in `src/api`. Resource files configure it and add only non-CRUD calls. Do not copy the list/get/create/update/delete block per resource.
- DATA-6 [target] `request()` throws a typed `ApiError` carrying `status`, `message` and, for 422, the field `errors`. The API layer has no UI side effects: no `alert()`, no toasts.
- DATA-7 [convention] Query parameters (filters, sort, page, limit) are typed once and serialized only by `buildQuery`.
- DATA-8 [convention] The API is 1-based for `page`, the data grid is 0-based. Convert in the grid hooks only, nowhere else.

## States and errors

- DATA-9 [convention] Every query-driven view handles loading, error and empty states. A failed request must not leave the user on an endless "Loading...".
- DATA-10 [convention] Never swallow errors with an empty `catch`. Handle the error, show it, or rethrow.
- DATA-11 [convention] Dropdown option lists are capped by the API at `limit=100`. If the data can exceed that, use a searchable async select instead of silently requesting 100.
