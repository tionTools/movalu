<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'

import { Avatar } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

const TAIL_LENGTH = 5
const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

const props = defineProps<{
  class?: HTMLAttributes['class']
  id: KeyUser
  label?: string
  detail?: string
}>()

const name = computed(() => {
  const chars = Array.from(graphemes.segment(props.label ?? props.id), ({ segment }) => segment)
  return {
    start: chars.slice(0, -TAIL_LENGTH).join(''),
    end: chars.slice(-TAIL_LENGTH).join(''),
  }
})
</script>

<template>
  <span
    :class="
      cn(
        'inline-flex max-w-60 items-center gap-1 rounded-full bg-popover py-0.5 pr-2 pl-0.5 text-xs text-popover-foreground shadow-sm ring-1 ring-input ring-inset',
        props.class,
      )
    "
    data-slot="visitor-tag"
  >
    <Avatar :id="props.id" class="ring-popover" />
    <span class="flex min-w-0 whitespace-pre">
      <span class="overflow-hidden text-ellipsis">{{ name.start }}</span>
      <span class="shrink-0">{{ name.end }}</span>
    </span>
    <span v-if="props.detail" class="shrink-0 whitespace-nowrap text-muted-foreground">{{
      props.detail
    }}</span>
  </span>
</template>
