# Storybook

Storybook (`.storybook/`) runs on the app's own `vite.config.ts`:
`pnpm storybook` (port 6006), `pnpm build-storybook` (to `storybook-static/`, git-ignored).

- A kit component's stories live beside it: `src/components/ui/<name>/<Name>.stories.ts`, importing
  the component from the folder's barrel (`from '.'`). Anything with setup (stores, socket): a
  `story/` folder beside the feature with `*Example.vue` wrappers.
  Pattern: `src/components/ui/button/Button.stories.ts` — a `Default` playground with controls,
  then one story per facet (variants, sizes, icons, states).
- Titles are groups (`UI/…` for the kit). Each leaf title is unique, and no leaf may also be a
  group prefix (`UI/AlphabetLetter` can't gain `UI/AlphabetLetter/Selected`). The JSDoc above `export const X: Story` is its
  description: say what to look at.
- **Check light and dark** with the toolbar's *Scheme* switch. It sets the same
  `<meta name="color-scheme">` the app uses (theming.md), from `.storybook/preview.ts`;
  `.storybook/preview-head.html` provides the meta.
- Every story gets a fresh Pinia (`setup` in `.storybook/preview.ts`).
- Tailwind classes that appear only in a story added while the server runs aren't generated until a
  restart (or a touch of `src/global.css`).
- **After `pnpm contracts:update`, warn the user to clear Storybook's cache** if it is running:
  it keeps a prebundled copy of `@movalution/contracts` and serves the old version, so a new
  export fails in the browser (`does not provide an export named …`). Stop it,
  `rm -rf node_modules/.cache/storybook`, start `pnpm storybook` again. Never restart it yourself.
- `esbuild`'s install script is allowed in `pnpm-workspace.yaml` (`allowBuilds`); Storybook needs it.
