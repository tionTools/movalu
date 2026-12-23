import { watch } from 'vue'
import { useDocumentVisibility, useTimeoutFn } from '@vueuse/core'
import { useSocketStore } from '@/stores/socket'

const HIDDEN_MS = 6_000

/** The socket lives while the tab is visible: a hidden tab lets it go after `HIDDEN_MS`. */
export function useSocketWhileVisible() {
  const socketStore = useSocketStore()
  const visibility = useDocumentVisibility()
  const { start, stop } = useTimeoutFn(() => socketStore.pause(), HIDDEN_MS, { immediate: false })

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
}
