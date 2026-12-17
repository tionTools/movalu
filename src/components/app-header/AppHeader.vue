<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { useWindowScroll } from '@vueuse/core'
import { ref, watch } from 'vue'

import { Logo } from '@/components/ui/logo'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const { y } = useWindowScroll()
const topBarHidden = ref(false)

watch(y, (next, prev) => {
  if (next <= 0) topBarHidden.value = false
  else if (next > prev) topBarHidden.value = true
  else if (next < prev) topBarHidden.value = false
})
</script>

<template>
  <div
    :class="
      cn(
        'sticky top-0 z-10 duration-200 motion-safe:transition-transform',
        topBarHidden && '-translate-y-8',
        props.class,
      )
    "
    :data-top-bar="topBarHidden ? 'hidden' : 'shown'"
    data-slot="app-header"
  >
    <div class="h-8 bg-muted" data-slot="app-header-top-bar">
      <div class="container flex h-full items-center justify-end gap-2">
        <slot name="top-bar" />
      </div>
    </div>
    <header class="h-16 bg-muted">
      <div class="container grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div class="flex items-center justify-start">
          <slot name="logo">
            <Logo class="h-6" />
          </slot>
        </div>
        <nav class="flex items-center justify-center gap-4">
          <slot name="menu" />
        </nav>
        <div class="flex items-center justify-end gap-2">
          <slot name="actions" />
        </div>
      </div>
    </header>
  </div>
</template>
