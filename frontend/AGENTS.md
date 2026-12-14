# Frontend Agent Guide (Next.js)

Stack: Next.js 16 (App Router, Turbopack, `cacheComponents` enabled), React 19, TypeScript strict,
Tailwind 4, MUI 9 + MUI X DataGrid, react-hook-form.
Import alias: `@/*` maps to `frontend/*`, so write `@/src/...`, not `../../`.
API base URL: `NEXT_PUBLIC_API_URL` (default `http://127.0.0.1:8000/api/v1`).
Routes follow `app/<resource>/page.tsx` (list), `create/page.tsx`, `[id]/page.tsx` (edit).

Before changing anything under `frontend/`, read:

- `.agents/rules/react-next.md`
- `.agents/rules/data-fetching.md`
- `.agents/rules/forms.md`
- `.agents/rules/ui.md`
- `.agents/rules/testing.md`

## Resource contract

A frontend resource is one contract spread across these files. Check and update every
one that the change touches:

type -> API module -> query keys -> form schema -> form component -> list page -> create/edit pages -> navbar link

Cross-check with the backend: the form must expose every field the backend FormRequest accepts,
and the input type must contain only fields the API accepts.

## Done means

Run in `frontend/` and fix failures before finishing:

1. `npm run lint`
2. `npx tsc --noEmit`
3. `npm run build`
4. UI changes: verified in the running app (`npm run dev`) in light and dark mode, or state that you could not.

Next.js behaviour differs from older versions. Read the guides in `node_modules/next/dist/docs/`
before using caching, routing or rendering APIs.
