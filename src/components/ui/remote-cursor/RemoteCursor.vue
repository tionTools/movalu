<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { MousePointer2 } from '@lucide/vue'

import { useAvatarColor } from '@/components/ui/avatar'
import { VisitorTag } from '@/components/ui/visitor-tag'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
  id: KeyUser
  label?: string
  detail?: string
}>()

const color = useAvatarColor(() => props.id)
</script>

<template>
  <span
    :class="cn('pointer-events-none flex flex-col items-start', props.class)"
    data-slot="remote-cursor"
  >
    <MousePointer2
      class="size-4 stroke-background"
      fill="currentColor"
      :style="{ color: `var(--avatar-${color})` }"
      aria-hidden="true"
    />
    <VisitorTag :id="props.id" :label="props.label" :detail="props.detail" class="ml-3" />
  </span>
</template>
