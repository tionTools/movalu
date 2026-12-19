<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { Label } from 'reka-ui'

import { cn } from '@/lib/utils'

const { class: class_, optional = false } = defineProps<{
  class?: HTMLAttributes['class']
  optional?: boolean
  for?: string
}>()
</script>

<template>
  <Label
    :for="$props.for"
    :class="
      cn(
        'flex w-fit gap-1 text-sm leading-none font-medium select-none group-data-[disabled=true]/field:opacity-50',
        class_,
      )
    "
    data-slot="field-label"
  >
    <slot />
    <span v-if="optional" class="font-normal text-muted-foreground">(optional)</span>
  </Label>
</template>
