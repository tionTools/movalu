<script setup lang="ts">
import { watch } from 'vue'

import { useMouseStore } from '@/stores/mouse'
import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'

import OnlineUsers from '../OnlineUsers.vue'

const props = defineProps<{
  state: 'online' | 'offline' | 'reconnecting'
  online: number
  cursors: number
  watching: boolean
}>()

const socketStore = useSocketStore()
const presenceStore = usePresenceStore()
const mouseStore = useMouseStore()

// No server here: the buttons change the stores the way the server's answers would.
mouseStore.toggle = () => mouseStore.$patch({ watching: !mouseStore.watching })
socketStore.reconnect = () => {
  socketStore.$patch({ connecting: true })
  setTimeout(() => socketStore.$patch({ connecting: false, connected: true }), 1500)
}

watch(
  () => ({ ...props }),
  () => {
    socketStore.$patch({
      connected: props.state === 'online',
      connecting: props.state === 'reconnecting',
    })
    presenceStore.$patch({ online: props.online })
    mouseStore.$patch({
      watching: props.watching,
      cursors: Array.from({ length: props.cursors }, (_, i) => ({
        id: `visitor-${i + 1}`,
        position: { x: 0, y: 0 },
        profile: null,
      })),
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex p-4">
    <OnlineUsers />
  </div>
</template>
