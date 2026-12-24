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
- **`src/components/<feature>/`** — pieces with app logic (stores, socket, api). They compose
  `ui`, never the reverse. Every store, a feature's too, is in `src/stores/`.
- `pages/` only imports and lays out.

A component that only renders what its props give it belongs in `components/ui/`, even when it is
Movalution-specific (`components/ui/alphabet/`); it moves to `components/<feature>/` only once it
reads a store, the socket or `api`. Kit component shape: a kebab-case folder, a
`class?: HTMLAttributes['class']` prop merged last with `cn()`, a `data-slot` on the root,
**no outer size or placement of its own** (width, height, margin, position — the caller sets them
through `class`, e.g. a breakpoint-dependent `h-6 md:h-8`; a fixed size only through a `size` variant), JSDoc only
where the type leaves a contract open (AGENTS.md → Comments).

ESLint enforces the `ui` and `lib` boundaries (`app/layer-ui`, `app/layer-lib` in
`eslint.config.ts`). It also keeps Tailwind classes in their canonical form (`app/tailwind`,
`eslint-plugin-better-tailwindcss`, the same suggestions the editor's Tailwind extension shows):
`pnpm lint` rewrites them, a freshly added shadcn component included, so lint after adding one.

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

## Input

`src/components/ui/input/` — a text field; sizes `default` (h-9) and `sm` (h-8). The ring, hover,
focus and error states live on the host `div` (`data-slot="input"`), not on the `<input>`: they
key off `has-[input:…]`. Attributes go to the inner `<input>` (`inheritAttrs: false`); `class`
goes to the host. Invalid: `invalid` or `aria-invalid`. Icons and hints go in the `leading` and
`trailing` slots. By default the field is set up for identifiers and single letters (no
spellcheck, no autocapitalise or autocorrect); `prose` turns them on for free text. The autofill
tint is painted on the host in `global.css` (`[data-slot='input']`), so the padding matches.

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

## AlphabetGrid

`src/components/ui/alphabet/AlphabetGrid.vue` — the grid for the alphabet. **Always 36 cells: the
33 letters of the Ukrainian alphabet** (letters the community removed included, in alphabet
order), **the apostrophe** (not a letter, but it needs a Latin form too), **then 2 free slots**
(stats or other visuals; never between letters). 36 fills every row
at 3, 4, 6, 9 and 12 columns, picked by container width (28, 40, 56, 72rem); nothing else is used.
- **A cell stays between 4:3 and square** (never taller than wide, never stretched): rows share
  the height the caller allows through `--alphabet-height` (default `100svh`) within those bounds,
  so wide layouts fit on screen and narrow ones scroll.
- The apostrophe and the 2 free slots always share the last row, so the free slots may merge into
  one wide cell (`col-span-2`) in every layout. Never span rows: the cells above are letters.
- Pure CSS (container queries and `cqw` in its scoped style). A cell that scales its content uses
  `[container-type:size]` and `cq` units. Story: `UI/AlphabetGrid`.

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

`src/components/ui/avatar/` — two sizes. `xs` (default, 12px): only the colour, for anonymous
visitors (online avatars, `VisitorTag`). `xl` (36px, two letters fit): a person — their picture (`src`); without one
(or while it loads or if it fails) the initials of the first and last word of `name`
(`useAvatarInitials`); without a name the `User` icon. Text is white, dark on the light hues
(`yellow`, `pink`). Without `id` the colour comes from `avatarColor(name)`.
**A visitor's colour has one source: `avatarColor(id)`** (`avatar/useAvatarColor.ts`), a pure hash
of the id over the avatar palette; the id passed is the account's `colorKey` when there is one
(cursors.md). Everything that shows a visitor (the avatars in `MouseToggle` (layout.md),
their cursor) takes it from there, so the same person has the same colour everywhere; never
adjust a colour for its neighbours. To keep equal colours apart in a stack, reorder with
`spreadByAvatarColor`. The background comes from `useAvatarColor(id)`, a stable hash over the avatar palette
(`--avatar-*` tokens in `global.css`, eight hues; no gray, which reads as an absent user). Never colour an
avatar outside that palette. `Avatar` has its own `ring-2`, so a list adds none: `xs` in the page background's colour, parting stacked avatars (on another surface the caller passes that surface's, `VisitorTag`: `ring-popover`); `xl` in the person's own colour, so it shows around their picture.

## DotPulse

`src/components/ui/dot-pulse/` — a status dot (`status`: `online` → `bg-indicator-online`,
`offline` → `bg-indicator-offline`) with a ping ring (`pulse`, on by default, `motion-safe:` only).
Decorative (`aria-hidden`): the text beside it states the status. Story: `UI/DotPulse`.

## VisitorTag and RemoteCursor

- `src/components/ui/visitor-tag/` — a visitor as a pill: their `Avatar`, a `label` (falls back to
  the id) and an optional muted `detail` (the masked email or IP). `detail` is always whole: it tells
  apart people with the same name. A long name is cut before its last letters, in CSS.
  Not a badge.
- `src/components/ui/remote-cursor/` — another visitor's cursor: `MousePointer2` (the icon of the
  `MouseToggle` button) filled with the visitor's `--avatar-*` colour, their `VisitorTag` always
  below it. Positioning stays with the caller (`components/mouse/MouseObserve.vue`).

## Logo and Skeleton

- `src/components/ui/logo/` — `src/assets/ua-logo.svg` as an `<img>` (its colours are fixed in the
  file; its gradient ids would clash if inlined). No size of its own: the caller sets it.
- `src/components/ui/skeleton/` — a placeholder while data loads; the caller sets its size and
  shape. Pulses only under `motion-safe`. Story: `UI/Skeleton`.
- `src/components/ui/sonner/` — toasts (vue-sonner) restyled: a status icon, a countdown bar along
  the bottom (paused while hovered, off under `motion-reduce`), action buttons in our `Button`
  styles. One `Toaster` for the app, in `src/App.vue` (layers: theming.md); show one with
  `toast()` / `toast.success()` … from `vue-sonner`. Story: `UI/Sonner`.
