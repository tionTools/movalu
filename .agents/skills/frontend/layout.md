# Layout: header, online users and account menu

- `src/components/app-header/AppHeader.vue` — the site header, built step by step. Three blocks in a
  `grid-cols-[1fr_auto_1fr]` inside `container`, so the menu stays centred whatever the sides hold:
  `#logo` (defaults to `Logo`), `#menu` (in a `<nav>`), `#actions` (the account menu).
- The whole block is `sticky top-0`: a top bar (`h-8`, the header's `bg-muted`; content through
  the `#top-bar` slot, right-aligned — `ConnectionStatus`, `OnlineCount`, `MouseToggle` and `ThemeToggle` in `MainLayout`, `sm` buttons to fit the bar) above the
  header (`h-16`). Scrolling down moves the block up by the bar's height (`-translate-y-8`), so the
  header stays pinned; scrolling up or reaching the top brings the bar back. Only `transform` moves
  (no layout shift), animated under `motion-safe:` only. The bar's height and the translate change
  together.
- The top bar's status is three pieces, one per feature, each reading only its own store and
  hiding its own content while the socket is down unless it is about the socket. **A piece is
  mounted whatever the socket's state** (it hides inside, never behind a parent's `v-if
  connected`): its store attaches socket listeners in setup, and created after the connection it
  misses the first broadcast (`presence:online`).
  - `components/connection/ConnectionStatus.vue` (the socket): only while not `online` (a login or logout
    reconnects without showing it) and not paused — a red `DotPulse`, `офлайн` and a reconnect button that shows `loading` while
    `socketStore.connecting` (socket.io retries on its own without limit, so it spins until the
    server answers or refuses).
  - `components/presence/OnlineCount.vue` (presence): a green `DotPulse`, the number, `онлайн`
    for screen readers only (`sr-only`) and a muted `UsersRound` icon (`aria-hidden`). The dot is
    still while connected and pulses only while this visitor's cursor is being sent: `MainLayout`
    passes `mouseStore.sending` as `pulse`, so presence knows nothing of cursors.
  - `components/mouse/MouseToggle.vue` (cursors): while watching, the cursors' avatars (at most 7,
    the rest as `+N`; only your page), then an icon `Button` (`aria-pressed`, `MousePointer2` /
    `MousePointer2Off`). It sits next to `OnlineCount`, not in it: either feature goes away alone.

  Stories `Features/ConnectionStatus`, `Features/OnlineCount`, `Features/MouseToggle` set the
  stores with `watch` on their props, not `watchEffect`, which would track the patched state and
  undo the story's own changes.
- `src/components/account/AccountMenu.vue` — the header's login state, read from `authStore`, no
  props. While `authStore.checking` (the first `/me`) it shows a skeleton, never "Log in", so a
  returning visitor doesn't see it flash. Events `login` ("Log in") and `settings` (the avatar's
  menu): `MainLayout` opens `LoginDialog`/`SettingsDialog`. Log out is its own: it asks through
  `useConfirmStore().confirm()` with `authStore.logout()` as the action (dialogs.md). Story:
  `Features/AccountMenu` (sets the store and stubs `logout` in `story/AccountMenuExample.vue`).
- Home page (`pages/home/Page.vue`): `components/home/CtaSection.vue` (its button scrolls to the
  alphabet, smoothly unless reduced motion) and `components/home/AlphabetSection.vue`
  (`AlphabetGrid` with `UKRAINIAN_LETTERS` and `APOSTROPHE`). Anything scrolled to sits under the
  sticky header: offset it by the header alone (`scroll-mt-16`), as scrolling down hides the top
  bar; the alphabet's `--alphabet-height` subtracts the same `4rem`. Change them with the header.
  Heights from the viewport use `svh`, not `dvh`: mobile browsers update `dvh` when a scroll ends
  (the address bar hides or shows), and the page jumps.
- Legal pages `/privacy` and `/terms` (`pages/legal/`, wrapped in `components/legal/LegalArticle.vue`)
  are what Google's brand verification checks, linked from the footer. The privacy text states
  what the code does with data; a change to that (stored fields, cookies, where votes go) updates
  the page and its `updated` date in the same change.
