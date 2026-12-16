<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="cn('flex flex-col gap-3 px-5 pt-4 empty:hidden', props.class)"
    data-slot="alert-dialog-body"
  >
    <slot />
  </div>
</template>
