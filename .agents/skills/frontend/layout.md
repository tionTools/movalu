# Layout: header and account menu

- `src/components/app-header/AppHeader.vue` — the site header, built step by step. Three blocks in a
  `grid-cols-[1fr_auto_1fr]` inside `container`, so the menu stays centred whatever the sides hold:
  `#logo` (defaults to `Logo`), `#menu` (in a `<nav>`), `#actions` (login, theme toggle).
- The whole block is `sticky top-0`: a top bar (`h-8`, the header's `bg-muted`; content through
  the `#top-bar` slot, right-aligned — `OnlineUsers` in `MainLayout`) above the
  header (`h-12`). Scrolling down moves the block up by the bar's height (`-translate-y-8`), so the
  header stays pinned; scrolling up or reaching the top brings the bar back. Only `transform` moves
  (no layout shift), animated under `motion-safe:` only. The bar's height and the translate change
  together.
- `src/components/account/AccountMenu.vue` — the header's login state, read from `authStore`, no
  props. While `authStore.checking` (the first `/me`) it shows a skeleton, never "Log in", so a
  returning visitor doesn't see it flash. Events `login` ("Log in") and `settings` (the avatar's
  menu): `MainLayout` opens `LoginDialog`/`SettingsDialog`. Log out is its own: it asks through
  `useConfirmStore().confirm()` with `authStore.logout()` as the action (dialogs.md). Story:
  `Features/AccountMenu` (sets the store and stubs `logout` in `story/AccountMenuExample.vue`).
