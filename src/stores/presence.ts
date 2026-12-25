import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { OnlineCount } from '@movalution/contracts'
import { useSocketStore } from '@/stores/socket'

export const usePresenceStore = defineStore('presence', () => {
  const socketStore = useSocketStore()
  const online = ref<OnlineCount | null>(null)
  const isReady = computed(() => online.value !== null)

  function handleOnline(next: OnlineCount) {
    online.value = Math.max(next - 1, 0)
  }

  socketStore.onConnected((socket) => {
    socket.on('presence:online', handleOnline)
  })

  socketStore.onDisconnected(() => {
    if (!socketStore.renewing) online.value = null
  })

  return { online, isReady }
})
