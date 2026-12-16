# Realtime: the socket and feature stores

Paths are under `src`.

- **One socket for the app**, owned by `stores/socket.ts` and typed as `AppSocket`
  (`types/socket.ts`). Never call `io()` anywhere else.
- A feature store attaches its listeners through `socketStore.onConnected(cb)` and resets its state
  in `socketStore.onDisconnected(cb)`. `onConnected` also fires at once when a socket already
  exists, so the order stores are created in doesn't matter. Pattern: `stores/presence.ts`.
- Emit through `socketStore.socket?.emit(...)`; the socket can be `null`.
- Validate payloads that originate from other users with the contract schema even though they pass
  through the server (`stores/mouse.ts`).

## Auth

- The token lives only in the server's httpOnly `token` cookie; the frontend never sees it.
- After login or logout, call `socketStore.reconnect()`: the handshake is the only moment the
  cookie reaches the socket server.
- Unauthorized arrives as `connect_error` with `data.code` 401/403 and sets
  `isAuthorized = false` (the server's auth middleware sets `data.code = 401`). Any other connection error lands in
  `connectError` once the client stops retrying.
- The login button sends a hard-coded token: there is no real authentication yet. Ask before
  building on any notion of user identity — the server identifies users by `socket.id`.
