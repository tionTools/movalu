<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="cn('rounded-md bg-primary/10 motion-safe:animate-pulse', props.class)"
    aria-hidden="true"
    data-slot="skeleton"
  />
</template>
