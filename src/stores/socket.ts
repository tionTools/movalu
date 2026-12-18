import { ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { io } from 'socket.io-client'
import type { AppSocket } from '@/types/socket'
import { CONTRACTS_MISMATCH, CONTRACTS_VERSION, type HandshakeAuth } from '@movalution/contracts'
import { useClientStore } from '@/stores/client'
import { useContractsStore } from '@/stores/contracts'

export const useSocketStore = defineStore('socket', () => {
  const socket = shallowRef<AppSocket | null>(null)
  const connected = ref(false)
  const connectError = ref<string | null>(null)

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

    connectedListeners.forEach((listener) => listener(s))

    s.on('connect', () => {
      connected.value = true
      connectError.value = null
    })
    s.on('disconnect', () => {
      connected.value = false
      disconnectedListeners.forEach((listener) => listener())
    })
    s.on('connect_error', (err) => {
      console.error('Connection error:', err)
      connected.value = false
      if (err.message === CONTRACTS_MISMATCH) useContractsStore().reportMismatch()

      if (s.active) return
      connectError.value = err.message
    })
  }

  function disconnect() {
    socket.value?.disconnect()
    socket.value = null
    connected.value = false
    connectError.value = null
  }

  function reconnect() {
    if (!socket.value) {
      connect()
      return
    }
    connectError.value = null
    socket.value.disconnect()
    socket.value.connect()
  }

  return {
    socket,
    connected,
    connectError,
    onConnected,
    onDisconnected,
    connect,
    disconnect,
    reconnect,
  }
})
