<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { CircleCheck, CircleX, Info, TriangleAlert } from '@lucide/vue'

import { cn } from '@/lib/utils'

import type { AlertDialogStatus } from '.'

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes['class']
    align?: 'center' | 'left'
    status?: AlertDialogStatus
  }>(),
  {
    align: 'left',
  },
)

const slots = defineSlots<{
  default: () => unknown
  icon?: () => unknown
}>()

const STATUS_ICONS = {
  success: { icon: CircleCheck, class: 'text-alert-success-foreground' },
  info: { icon: Info, class: 'text-alert-info-foreground' },
  warning: { icon: TriangleAlert, class: 'text-alert-warning-foreground' },
  'warning-2': { icon: TriangleAlert, class: 'text-alert-failed-foreground' },
  failed: { icon: CircleX, class: 'text-alert-failed-foreground' },
} as const
</script>

<template>
  <div
    :class="
      cn(
        'flex flex-col',
        props.align === 'center'
          ? 'items-center gap-4 px-5 pt-6 text-center'
          : 'items-start gap-3 px-5 pt-5 text-left',
        props.class,
      )
    "
    data-slot="alert-dialog-header"
  >
    <div
      v-if="slots.icon || props.status"
      :class="props.align === 'center' ? '[&_svg]:size-10' : '[&_svg]:size-6'"
      class="flex shrink-0 items-center justify-center [&_svg]:shrink-0"
      data-slot="alert-dialog-icon"
    >
      <slot name="icon">
        <Component
          :is="STATUS_ICONS[props.status].icon"
          v-if="props.status"
          :class="STATUS_ICONS[props.status].class"
        />
      </slot>
    </div>

    <div class="flex w-full flex-col gap-1">
      <slot />
    </div>
  </div>
</template>
