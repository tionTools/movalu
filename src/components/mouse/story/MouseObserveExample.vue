<script setup lang="ts">
import type { Cursor } from '@movalution/contracts'

import { useIntervalFn } from '@vueuse/core'
import { watchEffect } from 'vue'

import { useMouseStore } from '@/stores/mouse'
import { useSocketStore } from '@/stores/socket'

import MouseObserve from '../MouseObserve.vue'

const props = defineProps<{
  visitors: number
  moving: boolean
}>()

const socketStore = useSocketStore()
const mouseStore = useMouseStore()

socketStore.$patch({ connected: true })
mouseStore.$patch({ watching: true })

// Every other visitor is logged in; the rest are guests.
const NAMES: Cursor['profile'][] = [
  { name: 'Олена Петренко', emailMask: 'ol***o@g***.com', colorKey: 'a1b2' },
  { name: 'Тарас', emailMask: 'ta***s@u***.net', colorKey: 'c3d4' },
  { name: 'Mariia Koval', emailMask: 'ma***l@g***.com', colorKey: 'e5f6' },
]

function place(index: number, time: number): Cursor['position'] {
  const angle = time / 1500 + (index * 2 * Math.PI) / props.visitors
  const radius = 80 + index * 25
  return {
    x: Math.round(window.innerWidth / 2 + Math.cos(angle) * radius),
    y: Math.round(window.innerHeight / 2 + Math.sin(angle) * radius),
  }
}

watchEffect(() => {
  mouseStore.$patch({
    cursors: Array.from(
      { length: props.visitors },
      (_, i): Cursor => ({
        id: `visitor-${i + 1}`,
        position: place(i, 0),
        profile: NAMES[i % 2 === 0 ? i / 2 : -1] ?? {
          ipMask: i % 4 === 1 ? '93.184.*.*' : '2a02:2f0:…',
        },
      }),
    ),
  })
})

const { pause, resume } = useIntervalFn(
  () => {
    const now = Date.now()
    mouseStore.$patch((state) => {
      state.cursors.forEach((cursor, i) => (cursor.position = place(i, now)))
    })
  },
  250,
  { immediate: false },
)

watchEffect(() => (props.moving ? resume() : pause()))
</script>

<template>
  <MouseObserve class="min-h-screen">
    <div class="p-4 text-sm text-muted-foreground">Others' cursors are drawn over the page</div>
  </MouseObserve>
</template>
