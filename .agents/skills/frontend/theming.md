# Theming: tokens, fonts, light and dark


## Tokens

- The palette is hand-written in `src/global.css`: one custom property per semantic token in
  `:root`, each `light-dark(<light>, <dark>)`, mapped to Tailwind colours in `@theme inline`.
  The current values are shadcn-vue's neutral placeholders until the Movalution palette is set.
- **Components use semantic tokens only** (`bg-primary`, `text-muted-foreground`, `border-border`),
  never raw palette classes (`bg-gray-300`) or literal colours. A new need is a new token, added
  with both its light and dark value.
- **Borders are `ring-1 ring-input ring-inset`**, never `border` (as in `Button`'s
  `outline`): a ring takes no layout space. Real `border` only for internal separators.
  Selected or state changes are background swaps (`AlphabetLetter`'s `voted` → `bg-success`).
- Fonts are set in `@theme inline` (`--font-sans`, `--font-mono`) once chosen.

## Light and dark scheme

The page follows the system scheme on first visit; a user override is stored and wins until the
user switches back. Built per modern-web-guidance `dark-mode` and `dark-mode-toggle`.

- **Source of truth is `<meta name="color-scheme">`**: `light dark` (follow the system, the
  static default) or `light` / `dark`. `:root` maps it to the `color-scheme` property, and
  `light-dark()` follows that. **The base declaration stays `color-scheme: light dark`**; never
  hardcode one scheme.
- **The meta is written twice, keep both in step:** the blocking inline script in `index.html`
  sets a stored `light` / `dark` before first paint (no flash), and `useColorScheme()`
  (`src/lib/composables/useColorScheme.ts`, started in `App.vue`) takes over at runtime. It wraps
  vueuse's `useColorMode` pointed at the meta's `content`: storage, cross-tab sync and system
  changes come from vueuse. While on `auto` it writes the resolved system scheme. Both use the
  `localStorage` key `color-scheme`: `auto` / `light` / `dark`.
- `useColorMode`'s `disableTransition` is set to `false` on purpose: the user declined
  disabling all transitions on a scheme change. Button's colour transition therefore fades for
  ~150ms after a switch; don't re-enable it without asking.
- `toggle()` switches to the opposite of what is shown; landing back on the system scheme stores
  `auto` instead of pinning it. Never reset a stored scheme just because the system later matches
  it — that would make pinning a scheme impossible.
- **`dark:` classes are a custom variant** (`@custom-variant dark` in `src/global.css`) keyed on the
  meta and `prefers-color-scheme`, not on a `.dark` class. Don't add a `.dark` class or
  `.dark { … }` CSS; prefer `light-dark()` tokens over `dark:` where a token can carry it.
- The switch is `src/components/theme/ThemeToggle.vue` in the header: a two-state icon button
  that shows the current scheme (sun / moon) and calls `toggle()`. A three-state control
  (system / light / dark) belongs in a settings surface, if one is ever added.
