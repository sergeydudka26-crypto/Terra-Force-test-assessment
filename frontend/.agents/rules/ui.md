# UI and UX Rules

Status tags are defined in `.agents/rules/00-core.md` at the repo root.

## Styling

- UI-1 [target] Style with Tailwind utility classes through `className` only. Do not use `sx`, inline `style={{}}`, `styled()` / `makeStyles`, or CSS modules. To change what is inside a MUI component (input text, label, outline, menu paper), pass Tailwind classes through its slot props or `classes`, not a CSS file. Check: `grep -rnE "\bsx=|style=\{\{|\.module\.s?css" app src` finds nothing (ESLint rule in `quality.md`). Seen (at 7de6422): 95 `sx` props in 23 files. Not verified: which slot mechanism each MUI 5.16 component offers (`slotProps` on some; `InputProps`, `inputProps`, `InputLabelProps`, `SelectProps` or `classes` on others); write the right one here per component when you meet it.
- UI-2 [target] Colors come from the tokens in UI-9. No one-off fixes like `className="text-black"` on `<option>`. Text must meet WCAG AA contrast (4.5:1) in light and dark mode (the contrast table is in `design.md`).
- UI-3 [convention] Check layouts at 360px and 1280px wide. Tables scroll horizontally instead of breaking the page.
- UI-9 [target] Color tokens are defined once, as CSS variables in `app/globals.css` (`@theme`, Tailwind 4): dark values by default, light values behind one switch on `<html>` (a class or an attribute; `design.md` section 8). That file and the minimal MUI theme (UI-18) are the only places with hex colors. Components use token classes (`bg-surface`, `text-fg-muted`; names in `design.md` section 7). No hardcoded colors anywhere else. Check: `grep -rnE "#[0-9a-fA-F]{3,8}\b" app src --include='*.ts' --include='*.tsx'` finds nothing outside `src/theme.ts`. Seen (at 7de6422): seven hex colors written 45 times across 17 files, and `globals.css` set a light color scheme and Arial under a dark layout.
- UI-10 [convention] Every surface follows the active theme: table `Paper`, inputs, menus, dialogs, the login page. Never rely on MUI's light defaults for text or field colors (UI-18 is how MUI follows the tokens). Seen (at 7de6422): login inputs inherited MUI's near-black text on the `#0B0C0E` canvas (about 1.2:1 by calculation), and the grid was a white `Paper` on a dark canvas.
- UI-17 [target] Tailwind classes win over MUI's own styles, with one documented cascade setup (in `app/globals.css` and `Providers`). Proof, not assumption: a MUI `Button` with `className="bg-red-500"` renders red in the `next build` output and in Storybook (the `Cascade` story, with a `play` assertion on the computed background). Never fix an override with `sx` or with `!important` on one element. Not verified: Tailwind 4 puts utilities in CSS cascade layers and MUI 5's Emotion styles are unlayered, so they can win. Check the options (for example `important` in the Tailwind import, or `StyledEngineProvider` with `injectFirst`) in the Tailwind and MUI docs, and write the proven one here.
- UI-18 [target] A minimal MUI theme in `src/theme.ts` (`ThemeProvider` + `CssBaseline` in `Providers`) holds only what `className` cannot reach: `palette.mode` (it follows the same switch as the tokens), `background`, `text`, `primary`, `divider`, `typography.fontFamily`, `shape.borderRadius`. Its values mirror the `globals.css` tokens, and a unit test asserts they are equal, so no second copy can drift. No `styleOverrides` with styling logic, no `sx`. Not verified: whether MUI 5.16 accepts `var(--...)` values in `palette` (its color functions can throw on them); if not, keep the mirror and the test.

## Shared components

- UI-19 [target] `src/components/Dialog/Dialog.tsx` — a thin wrapper around MUI `Dialog` that forwards `children` and `props`. All dialogs use this wrapper instead of MUI `Dialog` directly.
- UI-20 [target] `src/components/ConfirmDialog/ConfirmDialog.tsx` — shared confirm dialog with `title`, `message`, `onClose`, `onConfirm` props. Labels come from next-intl `common` namespace (`common.yes`, `common.no`). Used for all destructive actions instead of `window.confirm`.
- UI-21 [target] `src/providers/SnackbarProvider.tsx` — shared toast stack. Fixed bottom-right container (`z-[1400]`, `aria-live="polite"`), max 5 simultaneous toasts, auto-close (error 10s, success/info 6s), per-toast close button, MUI `Alert role="alert"`. Exposed through `useSnackbar()`: `showSnackbar(message, severity)` and `showError(err, fallback?)`. Severity is exactly `error`|`info`|`success` (no `warning`).
- UI-22 [target] `window.alert` / `window.confirm` are banned ESLint-wide (`no-restricted-globals` for `alert`/`confirm`, `no-restricted-properties` for `window.alert`/`window.confirm`). Destructive actions use `ConfirmDialog` (UI-4); failures show through the shared toast (UI-5).
- UI-23 [convention] Create and update actions use `src/components/Buttons/Button.tsx` with `variant="create"` or `variant="update"`. It owns common icons, translated labels, and submit/link behavior.
- UI-24 [convention] With Next.js 16 Cache Components, navigation hooks that can suspend during prerender (`usePathname`, `useParams`, `useSearchParams`, and selected-segment hooks) must render inside a `Suspense` boundary with an appropriate fallback. Put the boundary above the component calling the hook; verify dynamic routes with `npm run build`.
- UI-25 [convention] Icon-only actions use `src/components/IconButtons/IconButton.tsx` variants. It owns the icon, translated default `aria-label`/`title`, and toggle state; set its `label` prop to a translated, row-specific label (for example, “Edit Toyota”) in data tables. Do not render raw MUI `IconButton` for application controls.

## Interaction

- UI-4 [target] Destructive actions use one shared `ConfirmDialog`, not `window.confirm`. It names what will be deleted and what else is affected. If the backend answers 409, show its message.
- UI-5 [target] Every mutation shows success or failure through one shared toast/snackbar mechanism. No `alert()`.
- UI-6 [convention] Navigation uses `Link`, actions use `button`. No clickable `div`s. Focus styles stay visible.
- UI-7 [convention] The shared `Loading` component fills the screen. Inline loading needs a compact variant, not another copy.
- UI-14 [convention] After a successful save, navigate with `router.push(<list path>)`, not `router.back()`. Seen: Cars, Dealers and Manufacturers edit used `back()`; Employees and Users used `push`.
- UI-16 [convention] No blank screen. Every async gate (auth bootstrap, query loading, query error, missing route param) renders a visible state.

## Data views

- UI-11 [convention] Every list passes `loading` and an error to `DataGrid`. Numeric columns are right-aligned with `tabular-nums`, and money goes through `Intl.NumberFormat`. A column `width` is applied or removed. Never render an object through `String()`. Rows-per-page options come from one constant. Seen: no page passed `loading`, so an empty grid flashed "No rows" while loading; `width` was ignored.
- UI-12 [convention] Icon-only controls have an `aria-label` (back, logout). Row actions name the row (`aria-label` "Edit Toyota", not just "Edit"). Form-level errors use `role="alert"`. Selected or active state is not shown by color alone. Seen: every row had two buttons named just "Edit" and "Delete".
- UI-13 [convention] Page titles come from one `PageHeader` (title, optional back, primary action). Titles are plural nouns without "Page" ("Cars", not "Cars Page"). Seen: "Cars Page" next to "Employees".
- UI-15 [target] Empty and error states come from shared `EmptyState` and `ErrorState` components (`design.md` section 5). Loading follows UI-7.

## Verification

- UI-8 [convention] A UI change is checked in the running app (`npm run dev`) in light and dark mode and, for shared components, in Storybook once it exists (SB-1). If you cannot run it, say so (CORE-6).
