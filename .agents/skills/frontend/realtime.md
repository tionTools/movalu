# Realtime: the socket and feature stores

Paths are under `src`.

- **One socket for the app**, owned by `stores/socket.ts` and typed as `AppSocket`
  (`types/socket.ts`). Never call `io()` anywhere else.
- A feature store attaches its listeners through `socketStore.onConnected(cb)` and resets its state
  in `socketStore.onDisconnected(cb)`. `onConnected` also fires at once when a socket already
  exists, but events sent before the listener is attached are lost: a feature store must be
  created before the socket connects (a component that uses it mounts whatever the socket's
  state, layout.md). Pattern: `stores/presence.ts`.
- **The socket lives while the tab is visible** (`composables/useSocketWhileVisible.ts`, called in
  `MainLayout`): a tab hidden for `HIDDEN_MS` calls `pause()`, a visible one connects or calls
  `resume()` at once, and a tab opened in the background connects when first shown. Once connected
  after a pause it calls `fetchMe()`: another tab may have logged in or out. `paused` is not a failure:
  `ConnectionStatus` stays hidden until the first attempt after `resume()` ends. What the visitor
  turned on must survive a pause: in `onDisconnected` keep it when `socketStore.paused`, and tell
  the server again on the socket's `connect` (`watching` in `stores/mouse.ts`).
- Emit through `socketStore.socket?.emit(...)`; the socket can be `null`.
- **What the server knows about the tab** (`ClientInfo`: route, viewport, pointer) lives in
  `stores/client.ts`. The handshake's `auth` is a function that reads it, so every reconnect sends
  the current values; changes go as `client:update` with only the changed field (viewport
  debounced). The route is the router's name and params **without `locale`**: one page in every
  language (i18n.md). It reads `router.currentRoute`, not `useRoute()`, as the auth function runs
  outside any component.
- Validate payloads that originate from other users with the contract schema even though they pass
  through the server (`stores/mouse.ts`).

## Auth

- The token lives only in the server's httpOnly `token` cookie; the frontend never sees it.
- After login or logout, call `socketStore.reconnect()`: the handshake is the only moment the
  cookie reaches the socket server. From a working connection this is a renewal, not a failure:
  `renewing` is true until the first attempt ends, and nothing may flicker or reset meanwhile. Show or
  hide by `socketStore.online` (connected or renewing), keep the state in `onDisconnected` when
  `renewing`, and tell the server again on `connect`. `connected` is only for what needs the server
  right now (the voting buttons).
- `presence:online` counts people, this visitor included (server skill, "Online counts people");
  the store keeps `online` as that minus one (others only), since `mouse:snapshot` never has the
  visitor's own cursor.
- Everyone connects, guests included (they count as online). **The login state is
  `authStore.authorized`** (boolean), from `GET /me` (200 = logged in with `name`/`avatar`, `UNAUTHORIZED` = guest; `fetchMe()` at start in `MainLayout`,
  after a login and after a pause; cleared on logout and by `UNAUTHORIZED`, never by another error; also gives `name` and `avatar` for the account menu).
  `authStore.checking` is true only until the first `/me` settles (answer or error) — never inferred from the socket connecting. A connection error lands in
  `connectError` once the client stops retrying.
- Login goes through `LoginDialog`: `GoogleSignIn` (`components/auth`) renders Google's button
  (Google Identity Services, client id `GOOGLE_CLIENT_ID` from the contracts) and hands its ID
  token to `authStore.login(provider, token)`; the server verifies it and sets its own session
  cookie. The GIS script loads with `useScriptTag(..., { manual: true })`:
  the default removes it on unmount, and the dialog unmounts the button on every close.
- Logout calls `google.accounts.id.disableAutoSelect()` (when the GIS script is loaded), so Google
  doesn't sign the visitor straight back in; never `revoke` there — that disconnects the app.
- **Changes are optimistic** (server skill, "Account data"): others see a new name at once; saving
  it takes a while and may fail. A **delivery feature** (not built) will bring such failures to the
  author over the socket: its own isolated store that registers a pending action and waits for the
  answer. Its design is to be discussed when it is built.
- Ask before building on any notion of user identity — the server identifies
  users by `socket.id`, except that the online count uses the account.
