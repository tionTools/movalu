import { computed, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { io } from 'socket.io-client'
import type { AppSocket } from '@/types/socket'
import { apiErrorSchema, CONTRACTS_VERSION, type HandshakeAuth } from '@movalution/contracts'
import { useClientStore } from '@/stores/client'
import { useContractsStore } from '@/stores/contracts'

export const useSocketStore = defineStore('socket', () => {
  const socket = shallowRef<AppSocket | null>(null)
  const connected = ref(false)
  /** Not connected yet, and socket.io is still trying (it retries without limit until the server refuses). */
  const connecting = ref(false)
  const connectError = ref<string | null>(null)
  /** Closed on purpose while the tab is hidden; stays true until the first attempt after `resume()` ends. */
  const paused = ref(false)
  /** Reconnecting on purpose from a working connection; true until the first attempt ends. */
  const renewing = ref(false)
  /** What the visitor sees as connected: a renewal does not count as a break. */
  const online = computed(() => connected.value || renewing.value)

  const connectedListeners = new Set<(socket: AppSocket) => void>()
  const disconnectedListeners = new Set<() => void>()

  function onConnected(listener: (socket: AppSocket) => void) {
    connectedListeners.add(listener)
    if (socket.value) listener(socket.value)
    return () => connectedListeners.delete(listener)
  }

  function onDisconnected(listener: () => void) {
    disconnectedListeners.add(listener)
    return () => disconnectedListeners.delete(listener)
  }

  function connect() {
    if (socket.value) return

    const s: AppSocket = io(import.meta.env.VITE_WS_URL, {
      withCredentials: true,
      // A function, so every reconnect (login, logout) sends the current page and viewport.
      auth: (send) =>
        send({
          contractsVersion: CONTRACTS_VERSION,
          client: useClientStore().info(),
        } satisfies HandshakeAuth),
      // retries: 3
    })
    socket.value = s
    connecting.value = true

    connectedListeners.forEach((listener) => listener(s))

    s.on('connect', () => {
      connected.value = true
      paused.value = false
      renewing.value = false
      connecting.value = false
      connectError.value = null
    })
    s.on('disconnect', () => {
      connected.value = false
      connecting.value = s.active
      disconnectedListeners.forEach((listener) => listener())
    })
    s.on('connect_error', (err) => {
      console.error('Connection error:', err)
      connected.value = false
      paused.value = false
      renewing.value = false
      connecting.value = s.active
      const refusal = apiErrorSchema.safeParse((err as { data?: unknown }).data)
      if (refusal.success && refusal.data.code === 'CONTRACTS_MISMATCH') {
        useContractsStore().reportMismatch()
      }

      if (s.active) return
      connectError.value = err.message
    })
  }

  function disconnect() {
    socket.value?.disconnect()
    socket.value = null
    connected.value = false
    connecting.value = false
    connectError.value = null
    paused.value = false
    renewing.value = false
  }

  /** Keeps the socket and its listeners for `resume()`. A socket the server refused is left alone. */
  function pause() {
    if (!socket.value?.active) return
    paused.value = true
    renewing.value = false
    socket.value.disconnect()
    connecting.value = false
  }

  function resume() {
    if (!paused.value || !socket.value || socket.value.active) return
    connecting.value = true
    socket.value.connect()
  }

  function reconnect() {
    if (!socket.value) {
      connect()
      return
    }
    // `resume()` makes a new handshake anyway.
    if (paused.value && !socket.value.active) return
    connectError.value = null
    connecting.value = true
    renewing.value = online.value
    socket.value.disconnect()
    socket.value.connect()
  }

  return {
    socket,
    connected,
    connecting,
    connectError,
    paused,
    renewing,
    online,
    onConnected,
    onDisconnected,
    connect,
    disconnect,
    pause,
    resume,
    reconnect,
  }
})
