import { watch } from 'vue'
import { useDocumentVisibility, useTimeoutFn } from '@vueuse/core'
import { useAuthStore } from '@/stores/auth'
import { useSocketStore } from '@/stores/socket'

const HIDDEN_MS = 6_000

export function useSocketWhileVisible() {
  const socketStore = useSocketStore()
  const authStore = useAuthStore()
  const visibility = useDocumentVisibility()
  let accountStale = false

  function pause() {
    socketStore.pause()
    accountStale = true
  }

  const { start, stop } = useTimeoutFn(pause, HIDDEN_MS, { immediate: false })

  watch(
    visibility,
    (state) => {
      if (state !== 'visible') {
        start()
        return
      }
      stop()
      socketStore.connect()
      socketStore.resume()
    },
    { immediate: true },
  )

  // The new handshake reads the cookie, which another tab may have changed by a login or logout.
  watch(
    () => socketStore.connected,
    (connected) => {
      if (!connected || !accountStale) return
      accountStale = false
      void authStore.fetchMe()
    },
  )
}
