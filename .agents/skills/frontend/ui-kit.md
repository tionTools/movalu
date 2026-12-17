# UI kit and where code lives

The kit is shadcn-vue (style `new-york`, `components.json`) on top of
reka-ui: component sources are copied into `src/components/ui/` and restyled to Movalution's
design system, which lives only in tokens (theming.md).

## Layers

Dependencies point one way: pages → features → `components/<feature>` → `components/ui` → `lib`.

- **`src/lib/`** — app-independent helpers and generic composables (`cn()` in `lib/utils.ts`,
  `lib/composables/`). Imports only libraries and `@/lib` (as `@/lib/…`, never `../`).
- **`src/components/ui/<name>/`** — presentation only: markup, styling, a11y, interaction. Everything
  arrives through props, models and events. No stores, sockets or `api`; types of
  server data come from `@movalution/contracts` (type imports only); static files (images, the logo) from `src/assets/`.
- **`src/components/<feature>/`** — pieces with app logic (stores, socket, api). They compose `ui`,
  never the reverse.
- `pages/` only imports and lays out.

A component that only renders what its props give it belongs in `components/ui/`, even when it is
Movalution-specific (`components/ui/alphabet/`); it moves to `components/<feature>/` only once it
reads a store, the socket or `api`. Kit component shape: a kebab-case folder, a
`class?: HTMLAttributes['class']` prop merged last with `cn()`, a `data-slot` on the root,
**no outer size or placement of its own** (width, height, margin, position — the caller sets them
through `class`, e.g. a breakpoint-dependent `h-6 md:h-8`; a fixed size only through a `size` variant), JSDoc only
where the type leaves a contract open (AGENTS.md → Comments).

ESLint enforces the `ui` and `lib` boundaries (`app/layer-ui`, `app/layer-lib` in
`eslint.config.ts`).

**No barrel files**, except one `index.ts` per folder under `components/ui/` (shadcn-vue
convention): it exports the components and their `cva` variants. Cross-folder imports go through
that barrel; within a folder, relative imports.

## Reuse before you build

- Every element starts from the kit: an action is `Button`, a text field is `Input`, a modal is
  `Dialog`. No styled raw `<button>`, `<input>` or hand-made overlays where the kit covers them.
- **Read our implementation first** (the `cva` in `index.ts` and the `.vue` files): the components
  are restyled and diverge from upstream shadcn-vue. Never assume the upstream API.
- A component another feature needs moves down to `components/ui` (or `components/<feature>`)
  instead of being copied.

## Button

`src/components/ui/button/` — reka `Primitive`, `cva` variants
(`default`, `secondary`, `destructive`, `outline`, `ghost`, `link`) and sizes (`lg`, `default`,
`sm`, `xs`) in `index.ts`, mapped to our tokens.

- **Icons go in the icon slots** `leadingIcon` / `trailingIcon`; an icon in the default slot sits
  inside the label's padding. Never size an icon inside a button: the variants size it.
- **Icon-only buttons take the `icon` prop** with the icon as the only child, and an `aria-label`.
- `loading` replaces the leading icon with a spinner and implies `disabled`.
- It renders `type="button"` by default; don't repeat it. Pass `type="submit"` for forms.
- Example in the app: `src/components/theme/ThemeToggle.vue`.

## AlphabetLetter

`src/components/ui/alphabet/` — one letter of the alphabet, a `Button` (`outline`) so it is
clickable. **Its state is derived from the letter's data, never passed as a status.** Props mirror
abetka's letter schema (`schemas/letter.schema.json` in the abetka repo): `source`, `variants`
(`AlphabetVariant`: `id`, `target`, `votes`), `defaultVariantId`, `defaultVisible`.

- **Every letter is clickable and opens its dialog**, never `disabled`: the dialog shows the
  variants' Unicode even when there is nothing to vote for.
- **Locked** (lock icon only) is computed: a single variant, no removal, no proposals. Its dialog
  has no vote or proposal controls.
- **Removal is a row among the variants** (trash icon), shown when `removable` or when the letter
  is already removed (`defaultVisible: false`). abetka removes a letter by visibility, never by an
  empty variant.
- `proposable` (plus icon by the source): the user may propose a variant of their own.
- `vote` is the user's choice — a variant `id` or `REMOVAL_VOTE` — marked by a check and the
  `success` background on its row. The row the alphabet uses now is bold.
- `removable`, `proposable`, vote counts and `vote` are **not in abetka's schema or the contracts
  yet**; the component takes them ahead of the data.
- The story is a single `Default` with controls, on `Ї`'s real variants; new facets are controls
  on it, not new stories, until the props settle.

## Adding and changing kit components

- **Any divergence is the user's call**: a new primitive, a raw element in place of a kit
  component, restyling or forking one. Ask first.
- **Never install shadcn-vue components yourself.** Ask the user to run
  `pnpm dlx shadcn-vue@latest add <name> [<name>…]`. Afterwards check the diff of
  `src/global.css`: the CLI writes tokens in `:root` / `.dark` blocks, which must be folded into
  the `light-dark()` tokens (theming.md) — a `.dark` block never applies here.
- The CLI reads the `@/*` alias from the root `tsconfig.json`, not `tsconfig.app.json`; without it
  it fails with `resolvedPaths: Required`. Keep both in step. It may still import `cn` from an npm package `cn`: point the import at `@/lib/utils` and remove the package. It also re-adds dependencies it needs (e.g. `button` for `alert-dialog`) over our restyled ones: restore them with `git restore`.
- For a reka-ui component with no shadcn-vue equivalent, use reka-ui directly inside
  `components/ui/<name>/`.
- **Editing a kit component** to fit the design is expected. Grep its usages first and ask when the
  change affects existing ones; when only one screen needs it, pass a `class` at the call site
  (`cn()` lets it win) instead.

## Avatar

`src/components/ui/avatar/` — one size (12px), **no name, initials or image**.
**A visitor's colour has one source: `avatarColor(id)`** (`avatar/useAvatarColor.ts`), a pure hash
of the id over the avatar palette. Everything that shows a visitor (the avatar in `OnlineUsers`,
their cursor) takes it from there, so the same person has the same colour everywhere; never
adjust a colour for its neighbours. To keep equal colours apart in a stack, reorder with
`spreadByAvatarColor`. The background comes from `useAvatarColor(id)`, a stable hash over the avatar palette
(`--avatar-*` tokens in `global.css`, eight hues; no gray, which reads as an absent user). Never colour an
avatar outside that palette. Stacked avatars are separated by `ring-2 ring-border-inverted` a token that follows the page background in both themes.

## OnlineUsers

`src/components/ui/online-users/` — who is online, for the header; one compact size. Not itself a
button: beside the display sits an icon `Button` (`aria-pressed`; the icon shows the action:
`MousePointer2` to show, `MousePointer2Off` to hide) that toggles the others' cursors through `v-model:watching`. Off: the count from
`presence:online` (`N онлайн`) after a pulsing `bg-indicator-online` dot (`motion-safe:` only). On: the avatars of `cursors` from `mouse:snapshot`, at most
`ONLINE_AVATARS_MAX` (7), and the rest of `online` as `+N`. The snapshot holds only visitors who
have moved their mouse, never yourself; `+N` is `online` minus the avatars shown, so it counts you
and those who have not moved. Stacked avatars keep the `ring-border-inverted` cutout. At `online` 0 the dot is a static gray one, the button is disabled, and `watching` drops back to `false`.

## VisitorTag and RemoteCursor

- `src/components/ui/visitor-tag/` — a visitor as a pill: their `Avatar` and a `label`, which
  falls back to the id (`KeyUser`) until the server sends something better. Not a badge.
- `src/components/ui/remote-cursor/` — another visitor's cursor: `MousePointer2` (the icon of the
  `OnlineUsers` toggle) filled with the visitor's `--avatar-*` colour, their `VisitorTag` always
  below it. Positioning stays with the caller (`components/mouse/MouseObserve.vue`).


## Logo and AppHeader

- `src/components/ui/logo/` — `src/assets/ua-logo.svg` as an `<img>` (its colours are fixed in the
  file; its gradient ids would clash if inlined). No size of its own: the caller sets it.
- `AccountMenu` (`ui/account-menu`) — the header's login state, pure UI: no requests, no stores,
  no dialogs. Props `authorized` (`null` renders nothing), `userId`, `userName`, `pending`; events
  `login` ("Log in" clicked), `settings` and `logout` (the avatar's menu). The login and settings
  dialogs are `components/dialogs/LoginDialog` and `SettingsDialog`, mounted in `MainLayout`. Story: `UI/AccountMenu`.
- `src/components/app-header/AppHeader.vue` — the new site header, built step by step (the old
  `src/components/Header.vue` stays in the app until it replaces it). Three blocks in a
  `grid-cols-[1fr_auto_1fr]` inside `container`, so the menu stays centred whatever the sides hold:
  `#logo` (defaults to `Logo`), `#menu` (in a `<nav>`), `#actions` (login, theme toggle).
- The whole block is `sticky top-0`: a top bar (`h-8`, the header's `bg-muted`; content through
  the `#top-bar` slot, right-aligned — `OnlineUsers` in `MainLayout`, mock data for now) above the
  header (`h-12`). Scrolling down moves the block up by the bar's height (`-translate-y-8`), so the
  header stays pinned; scrolling up or reaching the top brings the bar back. Only `transform` moves
  (no layout shift), animated under `motion-safe:` only. The bar's height and the translate change
  together.