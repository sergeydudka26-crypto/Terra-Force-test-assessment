# Code Quality Rules

Status tags are defined in `.agents/rules/00-core.md` at the repo root.
Each rule names the check that proves it. "Seen" lines are real failures from earlier agent work (at commit 7de6422); they are history, not a claim about today's code.

## Gates

- QUAL-1 [enforced] `npm run lint` exits 0: no errors, and no new warnings in files you touched. Run it and quote the result (CORE-6).
- QUAL-2 [convention] `eslint-disable` needs a same-line reason. Prefer fixing the code. Seen: the `react-hooks/exhaustive-deps` warning on the debounce effect in `DataGridHeader` was left in place.
- QUAL-12 [convention] All files are formatted with Prettier. Check: `npm run format:check` exits 0. It becomes [enforced] when CI runs it (`.github/workflows/quality.yml` has no format step yet).

## Dead code and placeholders

- QUAL-3 [convention] No dead code. Delete unused files, exports, hook members, props and config keys in the same change. A new export needs a caller in that change (CORE-17). Check: lint for unused variables, plus `grep -rn "<Name>" app src` for each export you added or stopped using. Seen: `DataGridRow.tsx` (only an unused import and a comment), `Navbar.tsx`, `useSort.toggleSort`, `API_CONFIG.SALES`, and a column `width` field the grid never read.
- QUAL-4 [convention] App Router code imports from `next/navigation`, never `next/router`. Seen: `DataGridRow.tsx` imported `Router` from `next/router`.
- QUAL-5 [convention] Comments say why, not what changed. No narration ("Changed default to 10") and no "for now" stubs. Unfinished work is not committed: finish it (CORE-7) or ask (CORE-4). Check: `grep -rnE "for now|TODO|FIXME|not implemented" app src` finds nothing new in your diff. Seen: "using SelectField as a placeholder for now" on Manufacturer create; the API requires `dealer_id` as an array, so that form could never succeed.

## One source of truth

- QUAL-6 [convention] A type, constant, option list or helper is declared once and imported. Seen: `SortDirection` declared in `api/Request.ts` and in `useSort.ts`; `User` declared in `AuthProvider.tsx` and in `types/User.ts`; `'/auth/login'` typed as a string in `login/page.tsx` while `API_CONFIG.AUTH.LOGIN` exists.
- QUAL-7 [convention] Extract the third copy of a block (page, hook, dialog, loading state) before you add it (FE-4, FE-12). Seen: 8 copies of the same `CircularProgress` loading block; 5 list pages that differ only in their columns.

## Failure paths

- QUAL-8 [convention] Every call that can fail has a visible failure path. No bare `await api.x()` in an event handler, no mutation without `onError`, no empty `catch`, no catch that replaces the server message with a generic one (DATA-10, DATA-13, FORM-4). Seen: delete on the dealers, manufacturers, employees and users lists awaited without try/catch, so a 409 showed nothing; create and edit forms had no `onError`, so a 422 showed nothing; cars delete replaced the server message with a fixed alert.
- QUAL-9 [convention] Code that builds or transforms data has a test (FTEST-3). Seen: `buildQuery(new URL(...), opts)` returned `"page=2"` instead of the full URL. The branch had no caller and no test.

## Review before you report

- QUAL-10 [convention] Read your own `git diff` before reporting done. It contains only files the task needs (CORE-1), no debug output, no commented-out code, no build artifacts.
- QUAL-11 [convention] Verify behaviour, not only the build. `tsc` and `build` passed while Manufacturer create and Employee create could never succeed. For every screen you change, prove one success path and one failure path (FTEST-7), or say you could not.

## TypeScript strictness

- FE-14 [convention] `any` is forbidden everywhere, including stories. `// @ts-expect-error` is allowed only with a same-line reason comment, and must be removed when `tsc` reports TS2578 (unused directive). `// @ts-ignore` is forbidden.

## Enforcement backlog

These ESLint additions catch the "Seen" failures mechanically; they are code changes for the owner, not part of a rules change. Add them to `eslint.config.mjs` after `...nextTs` and fix the violations in the same change. The matching rules then become [enforced]. ESLint flat config replaces (does not merge) the options of a rule that appears in a later block, so each rule appears once.

```js
{
    rules: {
        "@typescript-eslint/no-unused-vars": "error",
        "react-hooks/exhaustive-deps": "error",
        "no-restricted-globals": [
            "error",
            { name: "alert", message: "Use the shared toast (UI-5)." },
            { name: "confirm", message: "Use ConfirmDialog (UI-4)." },
        ],
        "no-restricted-properties": [
            "error",
            { object: "window", property: "alert", message: "Use the shared toast (UI-5)." },
            { object: "window", property: "confirm", message: "Use ConfirmDialog (UI-4)." },
        ],
    },
},
{
    files: ["app/**/*.{ts,tsx}", "src/**/*.{ts,tsx}"],
    ignores: ["src/theme.ts"],
    rules: {
        "no-restricted-syntax": [
            "error",
            { selector: "JSXAttribute[name.name='sx']", message: "Tailwind classes only (UI-1)." },
            { selector: "JSXAttribute[name.name='style']", message: "Tailwind classes only (UI-1)." },
            { selector: "Literal[value=/^#[0-9a-fA-F]{3,8}$/]", message: "No hex colors in components (UI-9)." },
        ],
        "no-restricted-imports": [
            "error",
            {
                paths: [
                    { name: "next/router", message: "Import from next/navigation (QUAL-4)." },
                    { name: "@emotion/styled", message: "Tailwind classes only (UI-1)." },
                    { name: "@mui/material/styles", importNames: ["styled"], message: "Tailwind classes only (UI-1)." },
                    { name: "@mui/system", importNames: ["styled"], message: "Tailwind classes only (UI-1)." },
                ],
                patterns: ["**/*.module.css", "**/*.module.scss"],
            },
        ],
    },
},
```
