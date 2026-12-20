<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { Avatar } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
  id: KeyUser
  label?: string
  detail?: string
}>()
</script>

<template>
  <span
    :class="
      cn(
        'inline-flex max-w-40 items-center gap-1 rounded-full bg-popover py-0.5 pr-2 pl-0.5 text-xs text-popover-foreground shadow-sm ring-1 ring-input ring-inset',
        props.class,
      )
    "
    data-slot="visitor-tag"
  >
    <Avatar :id="props.id" class="ring-popover" />
    <span class="truncate">
      {{ props.label ?? props.id }}
      <span v-if="props.detail" class="text-muted-foreground">{{ props.detail }}</span>
    </span>
  </span>
</template>
