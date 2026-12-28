# Storybook Rules

Status tags are defined in `.agents/rules/00-core.md` at the repo root.
Storybook is installed (`@storybook/nextjs-vite` ^11, `eslint-plugin-storybook` ^11, `msw-storybook-addon` ^3) and its checks exist; rules that can be verified by a command are [convention] or [enforced], remaining [target] only where the check is not yet wired up (CORE-20).
Purpose (DOC-1): stories are living documentation of the shared components, for the owner's learning as well as for review.

- SB-1 [convention] Every shared component in `src/components` has a `*.stories.tsx` next to it with `tags: ["autodocs"]`. Check: grep for `tags: ["autodocs"]` next to each shared component. A new shared component without stories is not done (DOC-5).
- SB-2 [convention] Stories cover every visual state the component has: default, loading, empty, error, disabled, validation error, long text, many rows. Data comes from typed fixtures (FTEST-8), never `any` or lorem ipsum.
- SB-3 [convention] Stories get color tokens from `app/globals.css` and providers from decorators. No `sx`, inline `style`, hex colors or CSS modules in stories (UI-1, UI-9).
- SB-4 [convention] Accessibility violations fail the story test (the a11y addon is installed). A known violation is marked `todo` on that story with a comment naming the rule it breaks (for example `color-contrast`); it is never disabled silently. It becomes [enforced] when the a11y addon runs in CI.
- SB-5 [convention] Stories never use the network. API data comes from MSW handlers, with `onUnhandledRequest: "error"` (FTEST-9).
- SB-6 [convention] Components contain no Storybook-specific props or branches, and app code never imports from `.storybook` or `*.stories.tsx`.
- SB-7 [convention] `eslint-plugin-storybook` (recommended config) is on (installed), and `npm run build-storybook` passes for any change to a shared component. It becomes [enforced] when both run in CI (CI has no storybook/build-storybook step yet).
- SB-8 [convention] No demo stories, and no committed `storybook-static` or `storybook.log`.
- SB-9 [convention] The MDX learning pages (`src/stories/docs/`) describe the code as it is today and mark every [target] rule they mention.
- SB-10 [convention] Storybook processes Tailwind: the `@tailwindcss/vite` plugin in `viteFinal` (same version as `tailwindcss`) and `app/globals.css` imported in `.storybook/preview.tsx`. The app's `@tailwindcss/turbopack` works only under Turbopack. A `Cascade` story proves UI-17. Check: `Preview`, `Meta`, `StoryObj` are imported from `@storybook/nextjs-vite`, not `@storybook/react`.

- SB-11 [convention] `msw-storybook-addon` is connected as the addon `'msw-storybook-addon'` in `.storybook/main.ts` (`addons`), with no `mswDecorator`/`initialize` exports used from it; per-story handlers are set via `parameters.msw.handlers`. Check installed peer compatibility per FTEST-14; do not force conflicts with `--legacy-peer-deps`.
- SB-12 [convention] Keep the generated `public/mockServiceWorker.js` in the repository because `.storybook/main.ts` serves `public/` as a static directory and the MSW addon requires the worker to render stories. Regenerate it with the installed MSW CLI when the worker version changes; verify by opening a story without a missing-worker error.
