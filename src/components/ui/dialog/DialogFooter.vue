<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { DialogClose } from 'reka-ui'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes['class']
    showCloseButton?: boolean
  }>(),
  {
    showCloseButton: false,
  },
)
</script>

<template>
  <div
    :class="cn('flex flex-row items-center gap-2 px-6 pt-4 pb-6', props.class)"
    data-slot="dialog-footer"
  >
    <slot name="left" />
    <div class="min-w-16 grow" />
    <slot />
    <DialogClose v-if="showCloseButton" asChild>
      <Button variant="outline"> Close </Button>
    </DialogClose>
  </div>
</template>
