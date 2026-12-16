# Shared cursors

Paths are under `src`.

- Overlay: `components/mouse/MouseObserve.vue` (wraps `MainLayout`); toggle:
  `components/mouse/MouseWatchToggle.vue`; state: `stores/mouse.ts`. Server side:
  the server's mouse feature.
- Positions are **page coordinates** (`useMouse`, scroll included), sent throttled and only while
  the window has focus. Others' cursors are drawn at the same page coordinates.
- Only subscribers (`mouse:subscribe`) receive cursors; every connected client sends them.
- Known open problems — different viewport sizes or zoom misplace cursors, off-screen cursors are
  still rendered — are described with candidate solutions in `TODO.md`. Read it before
  changing how positions are sent or drawn, and update it when a decision is made.
