# UI and UX Rules

## Styling

- UI-1 [convention] MANDATORY: Use ONLY Tailwind CSS for all styling (`className`). Do not use `sx={{}}`, inline `style={{}}`, or CSS modules. MUI components must be styled using Tailwind classes via `className`.
- UI-1.1 [convention] MANDATORY: Use standard Tailwind classes (e.g., `min-w-32` instead of `min-w-[128px]`). Arbitrary values (e.g., `[...px]`) are prohibited without explicit user permission.
- UI-2 [target] Colors come from theme tokens (CSS variables or the Tailwind theme). No one-off fixes like `className="text-black"` on `<option>`. Text must meet WCAG AA contrast (4.5:1) in light and dark mode.
- UI-3 [convention] Check layouts at 360px and 1280px wide. Tables scroll horizontally instead of breaking the page.

## Interaction

- UI-4 [target] Destructive actions use one shared `ConfirmDialog`, not `window.confirm`. It names what will be deleted and what else is affected. If the backend answers 409, show its message.
- UI-5 [target] Every mutation shows success or failure through one shared toast/snackbar mechanism. No `alert()`.
- UI-6 [convention] Navigation uses `Link`, actions use `button`. No clickable `div`s. Focus styles stay visible.
- UI-7 [convention] The shared `Loading` component fills the screen. Inline loading needs a compact variant, not another copy.

## Verification

- UI-8 [convention] A UI change is checked in the running app (`npm run dev`) in light and dark mode. If you cannot run it, say so (CORE-6).
