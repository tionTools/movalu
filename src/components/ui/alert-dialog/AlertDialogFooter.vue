<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

import { alertDialogFooterVariants, type AlertDialogFooterVariants } from '.'

const props = defineProps<{
  class?: HTMLAttributes['class']
  variant?: AlertDialogFooterVariants['variant']
}>()
</script>

<template>
  <div
    :class="cn(alertDialogFooterVariants({ variant: props.variant }), props.class)"
    data-slot="alert-dialog-footer"
  >
    <slot />
  </div>
</template>
