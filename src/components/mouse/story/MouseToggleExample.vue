<script setup lang="ts">
import { watch } from 'vue'

import OnlineCount from '@/components/presence/OnlineCount.vue'
import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'

import MouseToggle from '../MouseToggle.vue'
import { useMouseStore } from '@/stores/mouse'

const props = defineProps<{
  cursors: number
  watching: boolean
  /** Fill the slot with presence's `OnlineCount`, as the header does. */
  presence: boolean
}>()

const socketStore = useSocketStore()
const presenceStore = usePresenceStore()
const mouseStore = useMouseStore()

// No server here: the button changes the store the way the server's answer would.
mouseStore.toggle = () => mouseStore.$patch({ watching: !mouseStore.watching })

watch(
  () => ({ ...props }),
  () => {
    socketStore.$patch({ connected: true })
    presenceStore.$patch({ online: 12 })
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
    <MouseToggle>
      <OnlineCount v-if="presence" />
    </MouseToggle>
  </div>
</template>
