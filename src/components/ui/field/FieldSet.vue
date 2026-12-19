<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

import { useProvideFieldSetDisabled } from './useFieldSetDisabled'

// min-w-0 counters the fieldset UA default min-inline-size: min-content.
const props = defineProps<{
  class?: HTMLAttributes['class']
  disabled?: boolean
}>()

useProvideFieldSetDisabled(() => props.disabled ?? false)
</script>

<template>
  <fieldset
    :class="
      cn(
        'flex min-w-0 flex-col gap-5',
        'has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
        props.class,
      )
    "
    :disabled="props.disabled"
    data-slot="field-set"
  >
    <slot />
  </fieldset>
</template>
