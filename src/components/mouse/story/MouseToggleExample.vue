<script setup lang="ts">
import { watch } from 'vue'

import { useSocketStore } from '@/stores/socket'

import MouseToggle from '../MouseToggle.vue'
import { useMouseStore } from '@/stores/mouse'

const props = defineProps<{
  cursors: number
  watching: boolean
}>()

const socketStore = useSocketStore()
const mouseStore = useMouseStore()

// No server here: the button changes the store the way the server's answer would.
mouseStore.toggle = () => mouseStore.$patch({ watching: !mouseStore.watching })

watch(
  () => ({ ...props }),
  () => {
    socketStore.$patch({ connected: true })
    mouseStore.$patch({
      watching: props.watching,
      cursors: Array.from({ length: props.cursors }, (_, i) => ({
        id: `visitor-${i + 1}`,
        position: { x: 0, y: 0 },
        profile: { ipMask: '93.184.*.*' },
      })),
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex p-4">
    <MouseToggle />
  </div>
</template>
