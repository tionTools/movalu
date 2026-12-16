<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { useMouse, useThrottleFn, useWindowFocus } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { RemoteCursor } from '@/components/ui/remote-cursor'
import { useMouseStore } from '@/stores/mouse'
import { useSocketStore } from '@/stores/socket'

const socketStore = useSocketStore()
const mouseStore = useMouseStore()
const { cursors, watching } = storeToRefs(mouseStore)

const isConnected = computed(() => socketStore.connected && watching.value)

const windowFocus = useWindowFocus()
const { x, y } = useMouse({ touch: false })
const mouse = shallowRef({ x: 0, y: 0 })

const throttleFn = useThrottleFn(() => {
  if (!windowFocus.value) return
  mouse.value = { x: x.value, y: y.value }
  mouseStore.move(mouse.value)
}, 100)

watch([x, y], throttleFn)
</script>

<template>
  <div class="static overflow-hidden">
    <slot />

    <template v-if="isConnected">
      <RemoteCursor
        v-for="cursor in cursors"
        :id="cursor.id"
        :key="cursor.id"
        class="cursor-dot"
        :style="{
          transform: `translate3d(${cursor.position.x}px, ${cursor.position.y}px, 0)`,
        }"
      />
    </template>

    <div v-if="isConnected" class="fixed bg-gray-300 bottom-0 left-0 pointer-events-none">
      <pre>x: {{ x }}, y:{{ y }}</pre>
      <pre>x: {{ mouse.x }}, y:{{ mouse.y }}</pre>
    </div>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.cursor-dot {
  @apply absolute z-20 pointer-events-none;
  transition: transform 250ms linear;
  will-change: transform;
}
</style>
