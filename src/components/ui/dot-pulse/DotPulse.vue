<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

import { dotPulseVariants, type DotPulseVariants } from '.'

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes['class']
    status?: DotPulseVariants['status']
    pulse?: boolean
  }>(),
  { pulse: true },
)
</script>

<template>
  <span :class="cn('relative flex size-2', props.class)" aria-hidden="true" data-slot="dot-pulse">
    <span
      v-if="pulse"
      :class="
        cn(
          'absolute inline-flex size-full rounded-full opacity-75 motion-safe:animate-ping',
          dotPulseVariants({ status }),
        )
      "
    />
    <span
      :class="cn('relative inline-flex size-full rounded-full', dotPulseVariants({ status }))"
    />
  </span>
</template>
