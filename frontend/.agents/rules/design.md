# Design System: Linear / Stripe Minimal (Dense SaaS)

## 1. Visual Direction & Mood

- **Aesthetic:** Precision, utility-first, ultra-clean engineering SaaS (inspired by Linear, Stripe Dashboard, Raycast).
- **Theme:** Default Dark Mode (`#0B0C0E` canvas) with optional crisp Light Mode (`#FAFAFA` canvas).
- **Density:** High information density with disciplined whitespace. Prioritize scannability, keyboard navigation, and fast data comprehension over decorative elements.

## 2. Color Tokens (Dark Mode Primary)

- **Background Canvas:** `#0B0C0E`
- **Elevated Surface (Cards, Sidebar, Modals):** `#121417`
- **Hover / Active Surface:** `#1A1D23`
- **Borders & Dividers:** `1px solid rgba(255, 255, 255, 0.08)` (subtle hairline borders; never heavy drop shadows).
- **Primary Text:** `#F4F5F6`
- **Secondary / Muted Text:** `#8A8F98`
- **Disabled Text:** `#525760` (disabled controls only; 2.5-2.7:1 on canvas and surface). Placeholder text uses the Secondary / Muted color.
- **Primary Accent (fill):** `#5E6AD2` (muted indigo) or `#2563EB` — used strictly for primary CTAs, active tabs, and focus rings. White text on it is 4.70:1 and 5.17:1. Neither is used as a text color.
- **Accent Text:** `#8B94E8` — accent used as text or icon color (selected nav item, links). `#5E6AD2` as text is 4.16:1 on canvas and 3.59:1 on hover, which fails AA.
- **Semantic Status Colors (low-saturation badges):**
  - Success: `#10B981` (bg `rgba(16, 185, 129, 0.12)`)
  - Warning: `#F59E0B` (bg `rgba(245, 158, 11, 0.12)`)
  - Danger: `#EF4444` (bg `rgba(239, 68, 68, 0.12)`)

## 3. Typography & Hierarchy

- **Primary Font:** `Geist` (loaded by `next/font` in `app/layout.tsx` as `--font-geist-sans`), `-apple-system`, `sans-serif`. Do not add Inter or fall back to Arial.
- **Monospace Font:** `JetBrains Mono` or `Geist Mono` (mandatory for IDs, API keys, timestamps, logs, and code).
- **Numbers:** Always apply `font-variant-numeric: tabular-nums` on tables, metrics, counters, and prices.
- **Scale:**
  - Page Title: `18px`–`20px`, `font-weight: 600`, tight tracking (`-0.01em`).
  - Section Header: `13px`–`14px`, `font-weight: 500`, secondary color or uppercase micro-label (`11px`, `tracking: 0.05em`).
  - Body / Table Cell: `13px`–`14px`, `line-height: 1.45`.
  - Micro / Meta / Badges: `11px`–`12px`.

## 4. Layout, Spacing & Geometry

- **App Shell:** Fixed left collapsible sidebar (`220px`–`240px` width) + sticky top header (`48px` height with breadcrumbs and primary action) + scrollable main workspace.
- **Spacing Scale:** Strict `4px` base grid (`4px`, `8px`, `12px`, `16px`, `24px`).
- **Border Radius:** Compact and crisp — `6px` for buttons/inputs, `8px` for cards/containers, `9999px` only for status pills/avatars.
- **Depth:** Use surface luminance shifts and `1px` borders instead of shadows. Use subtle `box-shadow` only on floating dropdowns, popovers, and command palettes (`Cmd+K`).

## 5. Component Rules

- **Buttons:** Compact height (`32px` standard, `28px` dense). Primary button has solid accent fill; secondary has `#1A1D23` fill + `1px` border; ghost has transparent background.
- **Tables & Lists:**
  - Row height: `36px`–`42px`.
  - Subtle `1px` bottom divider between rows; full-row hover highlight (`#16181D`).
  - Sticky table headers, inline filter bar at the top, right-aligned numeric columns.
- **Inputs & Forms:** Height `32px`, `1px` border, clear focus ring (`2px` muted accent), inline validation messages.
- **States:** Every data view must include a clean skeleton loader, an actionable empty state (icon + short explanation + 1 primary CTA), and a non-intrusive error banner.

## Shared UI Components

- **Button (`src/components/Buttons/Button.tsx`)**: one shared text button with `create` and `update` variants. Tests and stories are colocated in `Buttons/`.
- **IconButton (`src/components/IconButtons/IconButton.tsx`)**: one shared icon-only button with edit, delete, back, and theme variants. Tests and stories are colocated in `IconButtons/`.
- **Dialog (`src/components/Dialog/Dialog.tsx`)**: thin wrapper around MUI `Dialog` that forwards `children` and `props`. Use this for all dialogs instead of importing MUI `Dialog` directly.
- **ConfirmDialog (`src/components/ConfirmDialog/ConfirmDialog.tsx`)**: shared confirm dialog with `title`, `message`, `onClose`, `onConfirm` props. Button labels come from next-intl `common` namespace (`common.yes`, `common.no`). Use for all destructive actions instead of `window.confirm`.
- **Snackbar / Toast (`src/providers/SnackbarProvider.tsx`)**: shared toast stack rendered as a fixed bottom-right container (`z-[1400]`, `aria-live="polite"`). Max 5 simultaneous toasts. Auto-close: error 10s, success/info 6s. Each toast is a MUI `Alert` with `role="alert"` and a close button. Exposed via `useSnackbar()`: `showSnackbar(message, severity)` where severity is `error`|`info`|`success`, plus `showError(err, fallback?)`.

## 6. Strict Anti-Patterns (DO NOT USE)

- NO colorful gradients on backgrounds, cards, or buttons.
- NO neon glows, glassmorphism blur on main panels, or heavy drop shadows.
- NO nested cards inside cards (use dividers or subtle background shifts instead).
- NO oversized hero banners, decorative 3D illustrations, or generic marketing fluff inside the app workspace.
- NO rounded pill buttons (`border-radius: 999px`) for standard form actions.
- NO hex literals in components, and NO MUI default light palette on the dark canvas (white `Paper`, near-black input text) (UI-9, UI-10).
- NO native `alert()` / `confirm()`; use the shared toast and `ConfirmDialog` (UI-4, UI-5).
- NO status by color alone: pair badge colors with text or an icon.

## 7. Implementation Mapping

Tokens are CSS variables in `app/globals.css` (`@theme`, Tailwind 4): dark values by default, light values under the light switch (section 8). Components use the Tailwind classes below (UI-9). The minimal MUI theme (UI-18) mirrors these values for MUI's own palette only. The names are proposals; renaming them is cheap now and costly later.

| Token                      | CSS variable          | Tailwind class                      |
| -------------------------- | --------------------- | ----------------------------------- |
| Canvas                     | `--color-canvas`      | `bg-canvas`                         |
| Elevated surface           | `--color-surface`     | `bg-surface`                        |
| Hover / active             | `--color-hover`       | `bg-hover`                          |
| Border                     | `--color-line`        | `border-line`                       |
| Primary text               | `--color-fg`          | `text-fg`                           |
| Muted text                 | `--color-fg-muted`    | `text-fg-muted`                     |
| Disabled text              | `--color-fg-disabled` | `text-fg-disabled`                  |
| Accent fill                | `--color-accent`      | `bg-accent`                         |
| Accent text (links, nav)   | `--color-link`        | `text-link`                         |
| Success / warning / danger | `--color-success` etc | `text-success`, `bg-success/12` etc |

## 8. Light Mode Tokens (derived, contrast-checked)

Derived by calculation, not from the original design; the owner can change them.

Canvas `#FAFAFA`, surface `#FFFFFF`, hover `#F1F2F4`, border `rgba(0, 0, 0, 0.08)`, primary text `#0B0C0E`, muted text `#5B6068`, placeholder `#6B7078`, accent fill `#5E6AD2`, accent text `#4F5BC4`, success `#047857`, warning `#B45309`, danger `#DC2626`. Badge backgrounds use the same 0.12 alpha tints.

## 9. Contrast Checks (WCAG 2.x, computed)

New token pairs are computed with the relative-luminance formula and added here before use. Text needs 4.5:1.

| Pair (dark)                                  | Ratio              | Pair (light)                         | Ratio              |
| -------------------------------------------- | ------------------ | ------------------------------------ | ------------------ |
| Primary text on canvas                       | 17.93              | Primary text on canvas               | 18.75              |
| Muted on canvas / surface / hover            | 6.02 / 5.68 / 5.20 | Muted on canvas / white / hover      | 6.06 / 6.33 / 5.65 |
| Accent text on canvas / surface / hover      | 6.99 / 6.59 / 6.03 | Accent text on canvas / white        | 5.55 / 5.79        |
| White on accent fill `#5E6AD2` / `#2563EB`   | 4.70 / 5.17        | White on accent text color `#4F5BC4` | 5.79               |
| FAIL: `#5E6AD2` as text on canvas / hover    | 4.16 / 3.59        | Placeholder `#6B7078` on canvas      | 4.77               |
| FAIL: `#2563EB` as text on canvas            | 3.79               |                                      |                    |
| FAIL: disabled `#525760` on canvas / surface | 2.69 / 2.54        |                                      |                    |
| FAIL: MUI default input text on canvas       | 1.22               |                                      |                    |
