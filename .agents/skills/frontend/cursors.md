# Shared cursors

Paths are under `src`.

- Overlay: `components/mouse/MouseObserve.vue` (wraps `MainLayout`); toggle:
  `components/mouse/MouseToggle.vue` in the header top bar (layout.md, `mouseStore.toggle`);
  state: `stores/mouse.ts`; the rest of the feature is in `components/mouse/`. Server side:
  the server's mouse feature.
- Positions are **page coordinates** (`useMouse`, scroll included), sent throttled and only while
  the window has focus. Others' cursors are drawn at the same page coordinates.
- Only subscribers (`mouse:subscribe`) receive cursors; every connected client sends them.
- **Cursors are per page** (route name and params, not the URL): a subscriber sees only visitors on
  its route. On navigation the store clears its cursors at once; the server keeps the
  subscription, moves it to the new page and sends that page's snapshot (server skill).
- Each cursor is a `RemoteCursor` (ui-kit.md) coloured by `cursorColorKey(cursor)`
  (`stores/mouse.ts`): the account's `colorKey`, or the connection id for a guest.
  `MouseToggle`'s avatars and the account menu (`MeResponse.colorKey`) use the same key, so a logged-in visitor has one
  colour in every tab, session and place. The tag shows the profile's name and, muted, the masked
  email; a guest is `cursors.guest` ("Гість") with their masked IP (`ipMask`, masked by the server).
- Whose a cursor is comes from `mouse:snapshot` and `mouse:profile` (a newcomer's profile arrives
  just before its first `mouse:moved`, so the store keeps it until the cursor appears; a name
  change arrives the same way). `mouse:moved` carries the position alone; one without a known
  profile is a late move from the page just left and is dropped.
- `MouseObserve` clips the cursors to its own box (`relative overflow-clip`), so whoever wraps it
  gives it the page's height (`min-h-screen` in `MainLayout` and the story), or they vanish.
- Story: `Features/MouseObserve` (`components/mouse/story/`) fakes the socket by `$patch`ing the
  stores (`connected`, `watching`, `cursors`) and moving the cursors on a timer.
- Known open problems — different viewport sizes or zoom misplace cursors, off-screen cursors are
  still rendered — are described with candidate solutions in `TODO.md`. Read it before
  changing how positions are sent or drawn, and update it when a decision is made.
