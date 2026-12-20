# React and Next.js Rules

Status tags ([enforced], [convention], [target]) are defined in `.agents/rules/00-core.md` at the repo root.
Follow [target] rules in all new code.

## Components and rendering

- FE-1 [target] `page.tsx` files are Server Components that render a thin shell. Add `"use client"` only to the smallest interactive component (a table, a form). Today every page is a client component; do not copy that for new pages.
- FE-2 [convention] One component per file. Files are PascalCase for components and `useXxx` camelCase for hooks. A component over about 150 lines gets split.
- FE-3 [target] Feature code lives in `src/features/<resource>/` (`components/`, `hooks/`, `schema.ts`, `keys.ts`). Shared pieces stay in `src/components`, `src/api`, `src/types`. Pages in `app/` only compose them.
- FE-4 [target] Create and edit screens reuse one form component per resource. Do not copy a page to make its twin (current cars, dealers and manufacturers create/edit pages are about 90% identical).
- FE-5 [convention] Use `useEffect` only to sync with something outside React. Never use it to fetch data (see `data-fetching.md`).
- FE-12 [target] List pages are thin: one shared list screen (or `useResourceList`, DATA-12) plus a per-feature `columns` definition. Do not copy a list page body to add a resource (the cars, dealers, manufacturers, employees and users lists are the same page with different columns).
- FE-13 [convention] Route params are validated before use: `Number.isInteger(id)` or call `notFound()`. A failed detail query shows a not-found or error state, never an empty form that can be saved. Seen: `Number("abc")` became `NaN` and requested `/cars/NaN`; a failed load rendered an empty edit form.


## TypeScript

- FE-6 [enforced] `strict` is on. `npx tsc --noEmit` and `npm run lint` must pass.
- FE-7 [convention] No `any`, and no `@ts-ignore` / `@ts-expect-error` without a comment giving the reason.
- FE-8 [convention] Separate types per role: the entity as returned by the API, the input sent to the API, and generic wrappers such as `Paginated<T>`. An input type contains only fields the API accepts. Do not `Pick` read-only fields into it (`DealerInput` currently picks `employees_count`). Once the generated API types exist (DOC-2), the entity and input types are aliases of its schemas ([target]); do not keep a hand-written copy (DOC-4).
- FE-9 [target] Foreign-key ids are `number` everywhere. Do not mix `string[]` and `number` for the same id (`manufacturer_id: string[]` in `Dealer` vs `id: number`). The generated types (DOC-2) will check this automatically once they exist.
- FE-10 [convention] Imports use the `@/src/...` alias. Do not use deep relative paths like `../../..`.

## Environment

- FE-11 [convention] Only `NEXT_PUBLIC_*` variables reach the browser, so no secrets there. New variables are added to the frontend's README or env example.
