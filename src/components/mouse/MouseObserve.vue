<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { useMouse, useThrottleFn, useWindowFocus } from '@vueuse/core'
import { RemoteCursor } from '@/components/ui/remote-cursor'
import { useI18n } from 'vue-i18n'
import { cursorColorKey, useMouseStore } from '@/stores/mouse'
import { useSocketStore } from '@/stores/socket'
import type { PublicProfile } from '@movalution/contracts'

const socketStore = useSocketStore()
const mouseStore = useMouseStore()
const { t } = useI18n()

const isConnected = computed(() => socketStore.connected && mouseStore.watching)

function visitorTag(profile: PublicProfile) {
  return 'ipMask' in profile
    ? { label: t('cursors.guest'), detail: profile.ipMask }
    : { label: profile.name, detail: profile.emailMask }
}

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
  <div class="relative overflow-clip">
    <slot />

    <template v-if="isConnected">
      <RemoteCursor
        v-for="cursor in mouseStore.cursors"
        :id="cursorColorKey(cursor)"
        :key="cursor.id"
        v-bind="visitorTag(cursor.profile)"
        class="cursor-dot"
        :style="{
          transform: `translate3d(${cursor.position.x}px, ${cursor.position.y}px, 0)`,
        }"
      />
    </template>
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
