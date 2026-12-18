# Shared cursors

Paths are under `src`.

- Overlay: `components/mouse/MouseObserve.vue` (wraps `MainLayout`); toggle: the
  `OnlineUsers` button in the header top bar (`MainLayout`, `mouseStore.subscribe`/`unsubscribe`); state: `stores/mouse.ts`. Server side:
  the server's mouse feature.
- Positions are **page coordinates** (`useMouse`, scroll included), sent throttled and only while
  the window has focus. Others' cursors are drawn at the same page coordinates.
- Only subscribers (`mouse:subscribe`) receive cursors; every connected client sends them.
- **Cursors are per page** (route name and params, not the URL): a subscriber sees only visitors on
  its route. On navigation the store clears its cursors at once; the server keeps the
  subscription, moves it to the new page and sends that page's snapshot (server skill).
- Each cursor is a `RemoteCursor` (ui-kit.md) for the `Cursor`'s id: the same object and colour as
  in `OnlineUsers`, so a visitor's cursor and avatar always match.
- `MouseObserve` clips the cursors to its own box (`relative overflow-clip`), so whoever wraps it
  gives it the page's height (`min-h-screen` in `MainLayout` and the story), or they vanish.
- Story: `Features/MouseObserve` (`components/mouse/story/`) fakes the socket by `$patch`ing the
  stores (`connected`, `watching`, `cursors`) and moving the cursors on a timer.
- Known open problems — different viewport sizes or zoom misplace cursors, off-screen cursors are
  still rendered — are described with candidate solutions in `TODO.md`. Read it before
  changing how positions are sent or drawn, and update it when a decision is made.
