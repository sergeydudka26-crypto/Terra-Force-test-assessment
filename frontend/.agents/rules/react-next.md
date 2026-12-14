# React and Next.js Rules

Status tags: [enforced] tool/CI fails, [convention] review only, [target] desired state,
not yet true everywhere. Follow [target] rules in all new code.

## Components and rendering

- FE-1 [target] `page.tsx` files are Server Components that render a thin shell. Add `"use client"` only to the smallest interactive component (a table, a form). Today every page is a client component; do not copy that for new pages.
- FE-2 [convention] One component per file. Files are PascalCase for components and `useXxx` camelCase for hooks. A component over about 150 lines gets split.
- FE-3 [target] Feature code lives in `src/features/<resource>/` (`components/`, `hooks/`, `schema.ts`, `keys.ts`). Shared pieces stay in `src/components`, `src/api`, `src/types`. Pages in `app/` only compose them.
- FE-4 [target] Create and edit screens reuse one form component per resource. Do not copy a page to make its twin (current cars, dealers and manufacturers create/edit pages are about 90% identical).
- FE-5 [convention] Use `useEffect` only to sync with something outside React. Never use it to fetch data (see `data-fetching.md`).

## TypeScript

- FE-6 [enforced] `strict` is on. `npx tsc --noEmit` and `npm run lint` must pass.
- FE-7 [convention] No `any`, and no `@ts-ignore` / `@ts-expect-error` without a comment giving the reason.
- FE-8 [convention] Separate types per role: the entity as returned by the API, the input sent to the API, and generic wrappers such as `Paginated<T>`. An input type contains only fields the API accepts. Do not `Pick` read-only fields into it (`DealerInput` currently picks `employees_count`).
- FE-9 [target] Foreign-key ids are `number` everywhere. Do not mix `string[]` and `number` for the same id (`manufacturer_id: string[]` in `Dealer` vs `id: number`).
- FE-10 [convention] Imports use the `@/src/...` alias. Do not use deep relative paths like `../../..`.

## Environment

- FE-11 [convention] Only `NEXT_PUBLIC_*` variables reach the browser, so no secrets there. New variables are added to the frontend's README or env example.
