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

## Stacking

`z-index` only competes inside its stacking context, so the app is cut into fixed layers and a
component's own z-index stays private.

| Layer, bottom → top | Where | Classes |
| --- | --- | --- |
| page content | `<main>` in `src/layouts/MainLayout.vue` | `relative isolate` |
| header (top bar + header) | `src/components/app-header/AppHeader.vue` | `sticky top-0 z-10` |
| others' cursors | each cursor in `src/components/mouse/MouseObserve.vue` | `absolute z-20` |
| dialogs, alerts, popovers | reka-ui portals into `<body>` | `z-50` (kit) |
| toasts | `Toaster` teleported into `<body>` in `src/App.vue` | vue-sonner's own z-index (far above `z-50`) |

- **`#app` is `isolate`** (`index.html`): the whole app is one context, so anything portalled to
  `<body>` (dialogs) is always above the header and cursors, whatever z-index they carry.
  vue-sonner renders in place, not in a portal: the `Toaster` must stay teleported into `<body>`,
  or `#app`'s context traps it under the dialogs.
- A new app-wide layer goes into this table with its own step; never tune a number against another
  file's internals.
- **A component that uses `z-index` inside puts `isolate` on its own root**, so its `z-10` can't
  leak out and compete with its siblings.
- An overlay needs a position **and** a positive z-index; `z-index` is inert on a static non-flex
  item, and ties resolve by tree order. `overflow-hidden` ancestors clip whatever the z-index.
- **Never `overflow-hidden` above a `sticky` element** (the header): it makes the ancestor a scroll
  container, so `sticky` sticks inside it, not to the window. Clip with `overflow-clip` instead
  (`components/mouse/MouseObserve.vue`). The clipping element must be `relative`: `overflow-clip`
  doesn't clip `absolute` children positioned against an ancestor above it (others' cursors from a
  wider screen would add scrollbars).

## Page container

Site content is at most Tailwind's `--container-7xl` (80rem, 1280px) wide and centred beyond it:
Tailwind's `container`, extended by `@utility container` in `src/global.css`
(`margin-inline: auto`, `padding-inline: 1rem`, `max-width: var(--container-7xl)`). Its own
max-width overrides the built-in breakpoint steps, so it is fluid up to the cap. A full-width band
(header background, footer) keeps its own element and puts `container` on the inner one. Use
Tailwind's own scale, no custom width token.
