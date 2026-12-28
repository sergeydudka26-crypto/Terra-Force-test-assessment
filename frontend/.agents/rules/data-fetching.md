# Data Fetching Rules

## Server state

- DATA-1 [target] Server state uses TanStack Query (`@tanstack/react-query`, installed; the provider is the client `Providers` component rendered from `app/layout.tsx`). It is [target] because the dealers, manufacturers, employees and users lists still fetch in `useEffect`.
- DATA-2 [target] Query keys come from one key factory per resource (`carKeys.list(params)`, `carKeys.detail(id)`). No inline key arrays.
- DATA-3 [target] Every mutation invalidates the queries it affects: the resource's list and detail, plus related resources (deleting or editing a manufacturer also invalidates dealer lists and options). A screen must never need a manual reload to show its own change.
- DATA-4 [convention] No data fetching in `useEffect` plus `useState`. Use queries.

## API layer

- DATA-5 [convention] One generic `createResource<T, TInput>(path)` client lives in `src/api`. Resource files configure it and add only non-CRUD calls. Do not copy the list/get/create/update/delete block per resource.
- DATA-6 [target] `request()` throws a typed `ApiError` carrying `status`, `message` and, for 422, the field `errors`. The API layer has no UI side effects: no `alert()`, no toasts.
- DATA-7 [convention] Query parameters (filters, sort, page, limit) are typed once and serialized only by `buildQuery`.
- DATA-8 [convention] The API is 1-based for `page`, the data grid is 0-based. Convert in the grid hooks only, nowhere else.

## States and errors

- DATA-9 [convention] Every query-driven view handles loading, error and empty states. A failed request must not leave the user on an endless "Loading...".
- DATA-10 [convention] Never swallow errors with an empty `catch`. Handle the error, show it, or rethrow.
- DATA-11 [convention] Dropdown option lists are capped by the API at `limit=100`. If the data can exceed that, use a searchable async select instead of silently requesting 100.

## Lists, writes and retries

- DATA-12 [target] List screens use one `useResourceList(resource, params)` hook (`useQuery` with `placeholderData: keepPreviousData`) and pass `isLoading` and the error to the grid. No page-local `useState` for `rows` and `total`. Seen: four pages copied `useEffect` + `useState` + a `refresh` boolean toggled after delete, so late responses could overwrite newer filters; no page passed `loading` to `DataGrid`.
- DATA-13 [convention] Every write (create, update, delete) goes through `useMutation` with invalidation on success (DATA-3) and an `onError` that shows the server message (UI-5). Never `await api.delete()` inside an `onClick`.
- DATA-14 [target] The shared `QueryClient` sets `retry` to `false` for an `ApiError` with status 400-499 and keeps the default for network errors and 5xx. Seen: a 404 on a detail page retried three times with backoff (about 7 seconds) before any error state.
- DATA-15 [target] `request()` is the only place that interprets HTTP failures. It falls back to a status-based message when the body has no `message`, and on 401 (except for the login call) it clears the session and sends the user to `/login`. Seen: an expired token left the user on a page whose requests all failed.
- DATA-16 [target] Invalidation is defined once per resource in `src/features/<resource>/invalidation.ts` (for example `invalidateAfterManufacturerChange(queryClient)`) and covers the resource and its dependents: manufacturer -> dealers, cars; dealer -> manufacturers, cars, employees; car -> manufacturers, dealers; employee -> dealers, users. Mutations call it; pages do not pick keys by hand. Seen: forms invalidated only their own key, so counts on other lists updated only because those pages remounted.

## Session

- DATA-17 [target] Auth state is a status (`'loading' | 'authenticated' | 'anonymous'`), not `mounted` plus `return null`. While loading, render the compact `Loading` (UI-7), never an empty page. Seen: `AuthProvider` rendered nothing until `/auth/me` answered.
- DATA-18 [convention] Login and logout logic lives in `AuthProvider` only. `login(email, password)` returns a promise, handles an `/auth/me` failure, and uses `API_CONFIG.AUTH.*`. Pages do not call `request('/auth/login')`. Seen: the login page and the provider both implemented login, and `login()` had no `catch` on its `/auth/me` call.
- DATA-19 [convention] Do not call `setState` synchronously in an effect to read `localStorage` (the lint rule `react-hooks/set-state-in-effect` fails on it). Initialise from a lazy `useState` or `useSyncExternalStore`. The token is read only in `request()` and `AuthProvider`, and is never logged or put in a URL.
- DATA-20 [convention] `request()` sends an `Accept-Language` header resolved from localStorage `'locale'`, then `navigator.language` primary subtag, falling back to the generated `defaultLocale`. Supported locales come from the generated registry (I18N-6). This lets the backend return translated server error messages.
