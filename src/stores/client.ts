import { computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { useMediaQuery, useWindowSize, watchDebounced } from '@vueuse/core'
import type { ClientInfo, ClientRoute } from '@movalution/contracts'
import router from '@/router'
import { useSocketStore } from '@/stores/socket'

/** What the server knows about this tab: the page, the viewport and the pointer. */
export const useClientStore = defineStore('client', () => {
  const socketStore = useSocketStore()
  const { width, height } = useWindowSize()
  const fine = useMediaQuery('(pointer: fine)')
  const hover = useMediaQuery('(hover: hover)')

  const route = computed<ClientRoute>(() => {
    // The locale is not part of the page: /privacy and /en/privacy are one route.
    const { name, params: allParams } = router.currentRoute.value
    const { locale: _locale, ...params } = allParams
    return { name: String(name ?? 'unknown'), params }
  })
  const routeKey = computed(() => JSON.stringify(route.value))
  const viewport = computed(() => ({ width: width.value, height: height.value }))
  const pointer = computed(() => ({ fine: fine.value, hover: hover.value }))

  function info(): ClientInfo {
    return { route: route.value, viewport: viewport.value, pointer: pointer.value }
  }

  function update(change: Partial<ClientInfo>) {
    if (socketStore.connected) socketStore.socket?.emit('client:update', change)
  }

  watch(routeKey, () => update({ route: route.value }))
  watchDebounced(viewport, (value) => update({ viewport: value }), { debounce: 300 })
  watch(pointer, (value) => update({ pointer: value }))

  return { route, routeKey, info }
})
