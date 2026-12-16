<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { X } from '@lucide/vue'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import DialogClose from './DialogClose.vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
  noClose?: boolean
  closeDisabled?: boolean
}>()
</script>

<template>
  <div
    :class="cn('flex flex-row items-start gap-3 pt-6 pr-5 pb-4 pl-6 text-left', props.class)"
    data-slot="dialog-header"
  >
    <div class="flex grow flex-col gap-1">
      <slot />
    </div>

    <DialogClose v-if="!props.noClose" asChild>
      <Button :disabled="props.closeDisabled" aria-label="Close" size="sm" variant="ghost" icon>
        <X />
      </Button>
    </DialogClose>
  </div>
</template>
