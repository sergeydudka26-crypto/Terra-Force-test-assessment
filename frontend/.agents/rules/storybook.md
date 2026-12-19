# Storybook Documentation Rules

- SB-1 [enforced] Every shared component in `src/components` has a `*.stories.tsx` next to it with autodocs. A new shared component without stories is not done.
- SB-2 [enforced] Cover every visual state the component has (loading, empty, error, disabled, validation error). Use typed fixtures, never `any` or lorem ipsum data.
- SB-3 [enforced] Stories get color tokens from `app/globals.css` and providers from decorators. No `sx`, inline `style`, hex colors or CSS modules in stories (UI-1, UI-9).
- SB-4 [enforced] A11y violations fail the story test; a known violation is marked `todo` with a comment that names the rule it breaks.
- SB-5 [enforced] Stories never hit the network: MSW handlers only, `onUnhandledRequest: "error"`.
- SB-6 [enforced] Components contain no Storybook-specific code, and app code never imports from `.storybook` or `*.stories.tsx`.
- SB-7 [enforced] `eslint-plugin-storybook` (recommended config) is on, and `npm run build-storybook` passes for any change to a shared component.
- SB-8 [enforced] No demo stories, no committed `storybook-static` or `storybook.log`.
