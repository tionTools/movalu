---
name: frontend
description: Use for any change in the frontend (movalu) — a page, layout, component, the UI kit (button, input, dialog, shadcn-vue, reka-ui), colours, fonts, light/dark theme, Pinia store, router entry, socket event handling, an HTTP call, login/logout, the online counter, the shared cursors overlay, the voting buttons, Tailwind styling, or the frontend's .env.
---

Vue 3 + Pinia (setup stores) + vue-router + Tailwind 4 + `@vueuse/core`; `@` is `src`.

**Phones and desktop.** Every screen works at phone width and on desktop; check both before
calling UI work done.

## Reference files

| File | Read before |
| --- | --- |
| [ui-kit.md](ui-kit.md) | any component or markup: where code lives, the kit, adding or changing a kit component |
| [layout.md](layout.md) | the site header (`AppHeader`, its top bar), online users, the account menu, the home page sections |
| [theming.md](theming.md) | colours, fonts, tokens, the light/dark scheme, `dark:` classes, stacking (z-index layers), page container width |
| [storybook.md](storybook.md) | writing a story, running Storybook |
| [dialogs.md](dialogs.md) | a dialog, an alert or confirmation, a form in a dialog, unsaved changes |
| [forms.md](forms.md) | any form, a form field, validation (vee-validate, Zod) |
| [realtime.md](realtime.md) | any socket event, a new feature store, auth state, the socket lifecycle |
| [cursors.md](cursors.md) | the shared cursors overlay or its toggle |
| [i18n.md](i18n.md) | any user-facing text, a translation, a route or link (locale prefix), `<html lang>` |

## Modern web guidance

Consult the **modern-web-guidance** skill (Google Chrome's, vendored and pinned in
`skills-lock.json`) for any HTML, CSS or client-side JS change. Where it disagrees with
this skill, this skill wins. When the user declines a guide, record it here with the reason, so it
is not proposed again. Prefer reading guides from its `guides/` folder (guide id = file name;
find one with `grep -ril "<keyword>" .agents/skills/modern-web-guidance/guides`): its `npx`
commands serve the latest version, which may differ from the pinned one.

## Must-knows

- **No comments inside `<template>` or at the SFC root**; they go in `<script setup>`, next to
  the code they explain (comment rules: `AGENTS.md` → Comments).
- **Vue is overridden to the `rc` channel** in `pnpm-workspace.yaml` (Vue 3.6 RC). Check
  APIs against that version; don't remove the overrides without asking. Every `@vue/*` entry there
  moves together with `vue`.
- **`VITE_WS_URL` is the base URL for both HTTP and Socket.IO**, so it must be `http(s)://`, never
  `ws(s)://`. `.env` points at production, `.env.local` overrides it to `http://localhost:4003/`;
  both are git-ignored.
- **Never destructure a Pinia store** — no `storeToRefs`, no `const { foo } = useFooStore()`:
  `const fooStore = useFooStore()`, then `fooStore.foo`. **Never change store state from outside**;
  the store exposes actions. A story fakes state only through `$patch`
  (`components/mouse/story/MouseObserveExample.vue`).
- **Every dialog is its own wrapper component** in `src/components/dialogs/` (`LoginDialog`,
  `SettingsDialog`); layouts and pages never use the bare kit `Dialog`. The wrapper takes its
  `useDialog(key)` state, reads the stores it needs directly (`LoginDialog` → `useAuthStore()`,
  never an `authorized` prop), emits intent, and holds its own rules for closing itself
  (`LoginDialog` closes once `authStore.authorized` turns true). The layout or page mounts it and
  handles its events (`MainLayout`); a page's own dialogs are mounted in that page. Components only emit the intent to open
  (`AccountMenu` → `login`); lint keeps `components/ui` away from `@/composables` and stores.
- **One `Dialog` open at a time.** Every dialog opens through `useDialog(key)`
  (`src/composables/useDialog.ts`): `open()` refuses while another is open, `isOpen` binds to
  `v-model:open`. A new dialog adds its key to `DialogKey`, so all dialogs are listed there. An
  `AlertDialog` may open over a `Dialog` and stays outside `useDialog`.
- **Wire types and schemas come only from `@movalution/contracts`** (`AGENTS.md` → Backend
  contracts). The package is published from the server repo; the frontend sees a change only after
  `pnpm contracts:update` (latest version, then `type-check`; then warn about Storybook's cache,
  storybook.md), committed with `package.json` and `pnpm-lock.yaml`
  (`pnpm-workspace.yaml` lists it in `minimumReleaseAgeExclude`, so a fresh version installs at
  once).
- HTTP goes through `src/api` (xior with `credentials: 'include'`): `api` for requests a guest may
  make (`me`, `login`, `logout`; `UNAUTHORIZED` there is an answer), `authApi` for requests that
  need a login (its interceptor turns `UNAUTHORIZED` into `authStore.sessionExpired()`: the
  account is cleared, the socket reconnects and a "session ended" alert offers to log in, once). Both send
  `CONTRACTS_VERSION` in `CONTRACTS_VERSION_HEADER`, and the socket in `auth.contractsVersion`; the
  server refuses any other version (`CONTRACTS_MISMATCH`, contracts skill in movalu-ws), and `contractsStore.reportMismatch()` asks once for a reload through
  the confirm dialog, undismissable (dialogs.md). Parse every response
  with its contract schema.
- **The site will show which alphabet version (an abetka tag) it runs on,** like the contracts
  version. Decided, not built yet.
- **Errors are read by code, never by status or message.** Every server error is an `ApiError`
  (contracts' catalog): `src/api/errors.ts` → `toApiError` reads it from a failed request,
  `hasErrorCode` checks one, `errorText` gives the visitor's text from i18n `errors.<code>`
  (`NETWORK` when the server sent none). A new code in the contracts needs its text in every locale
  file. A socket refusal carries it as `connect_error` `data`, a failed ack as `error`.
- **A 5xx shows one toast** (`watchServerError` in `src/api/index.ts`, fixed toast id, so a burst
  of failures is one toast); the caller still gets the rejection. A request with no answer at all
  shows nothing: the socket going down already shows as `offline` in `ConnectionStatus`.
- **Every server feature can be switched off on its own** (cursors, presence, votes, …). A
  component or store built on one feature hides itself when that feature is off; one that uses
  two must keep the other part working. **A feature's components live in one folder**
  (`components/mouse/`: components and stories) and its store in `src/stores/` with all stores
  (`stores/mouse.ts`), so removing it is deleting the folder, the store and its lines in
  `MainLayout`. Where two features share a place, one gives the other a slot
  instead of reading its store: `MouseToggle` shows its slot (presence's `OnlineCount`) while not
  watching and its avatars while watching (layout.md). Don't merge features into one state or one
  flow.
- Only routes under `MainLayout` have a socket: it connects in the layout's setup and disconnects
  on unmount. Pages under `DefaultLayout` (404) have none.
- `AlphabetLetter` shows vote counts by the user's decision, but the server sends none yet. Don't
  invent counts in the app or rules for what wins: the community decides.
- `src/components/Votes.vue` sends `vote:cast` for its `target` with `emitWithAck` under a 5 s
  `timeout` (an outdated server never answers) and parses the reply with `voteResultSchema`; a
  failure or a timeout shows `errorText`.
- **Icons are `@lucide/vue`** components, imported one by one and sized with Tailwind. Find names
  with `grep -i "@component @name.*<keyword>" node_modules/@lucide/vue/dist/lucide-vue.d.ts`.
- A scoped `<style>` that uses `@apply` needs `@reference "tailwindcss";` first
  (`src/components/mouse/MouseObserve.vue`).
- Interface copy follows the manifesto's tone: human, plain, no bureaucratic language.
