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
- **Disabled / Placeholder Text:** `#525760`
- **Primary Accent:** `#5E6AD2` (muted indigo) or `#2563EB` — used strictly for primary CTAs, active tabs, and focus rings.
- **Semantic Status Colors (low-saturation badges):**
  - Success: `#10B981` (bg `rgba(16, 185, 129, 0.12)`)
  - Warning: `#F59E0B` (bg `rgba(245, 158, 11, 0.12)`)
  - Danger: `#EF4444` (bg `rgba(239, 68, 68, 0.12)`)

## 3. Typography & Hierarchy

- **Primary Font:** `Inter`, `-apple-system`, `sans-serif`.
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

## 6. Strict Anti-Patterns (DO NOT USE)

- NO colorful gradients on backgrounds, cards, or buttons.
- NO neon glows, glassmorphism blur on main panels, or heavy drop shadows.
- NO nested cards inside cards (use dividers or subtle background shifts instead).
- NO oversized hero banners, decorative 3D illustrations, or generic marketing fluff inside the app workspace.
- NO rounded pill buttons (`border-radius: 999px`) for standard form actions.

- UI-8 [convention] Always use `theme` palette tokens for all colors. No hardcoded hex or raw pixel values outside theme tokens.
