<script lang="ts" setup>
import type { ToasterProps } from 'vue-sonner'

import {
  CircleCheckIcon,
  CircleXIcon,
  InfoIcon,
  Loader2Icon,
  TriangleAlertIcon,
  XIcon,
} from '@lucide/vue'
import { computed } from 'vue'
import { Toaster as Sonner } from 'vue-sonner'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const props = defineProps<ToasterProps>()

// vue-sonner's own default; passed explicitly so the countdown bar runs on the same clock.
const DEFAULT_DURATION_MS = 4000
const duration = computed(() => props.duration ?? DEFAULT_DURATION_MS)
</script>

<template>
  <Sonner
    v-bind="props"
    :class="cn('toaster group font-sans', props.class)"
    :duration
    :style="{
      '--width': '360px',
      '--toast-icon-margin-start': '0px',
      '--toast-icon-margin-end': '0px',
      '--toast-svg-margin-start': '0px',
      '--toast-svg-margin-end': '0px',
      '--toast-duration': `${duration}ms`,
    }"
    :toastOptions="{
      classes: {
        toast: cn(
          'items-start gap-2 rounded-2xl border-0 bg-popover p-4 text-popover-foreground shadow-md',
          Number.isFinite(duration) &&
            'bg-linear-to-r from-(--toast-bar) to-(--toast-bar) bg-size-[100%_3px] bg-bottom-left bg-no-repeat [--toast-bar:var(--color-muted-foreground)] motion-safe:animate-[toast-countdown_var(--toast-duration)_linear_both] motion-reduce:bg-none data-[expanded=true]:[animation-play-state:paused] data-[type=error]:[--toast-bar:var(--color-alert-failed-foreground)] data-[type=info]:[--toast-bar:var(--color-alert-info-foreground)] data-[type=success]:[--toast-bar:var(--color-alert-success-foreground)] data-[type=warning]:[--toast-bar:var(--color-alert-warning-foreground)]',
        ),
        icon: 'h-6',
        content: 'flex-1 gap-0',
        title: 'py-0.5 text-sm leading-5 font-normal text-foreground',
        description: 'text-sm leading-5 text-muted-foreground opacity-90',
        actionButton: cn(
          buttonVariants({ variant: 'secondary', size: 'xs' }),
          'ml-2 px-2 focus-visible:shadow-none',
        ),
        cancelButton: cn(
          buttonVariants({ variant: 'ghost', size: 'xs' }),
          'ml-2 bg-transparent px-2 focus-visible:shadow-none',
        ),
      },
    }"
  >
    <template #success-icon>
      <CircleCheckIcon class="size-4 text-alert-success-foreground" />
    </template>
    <template #info-icon>
      <InfoIcon class="size-4 text-alert-info-foreground" />
    </template>
    <template #warning-icon>
      <TriangleAlertIcon class="size-4 text-alert-warning-foreground" />
    </template>
    <template #error-icon>
      <CircleXIcon class="size-4 text-alert-failed-foreground" />
    </template>
    <template #loading-icon>
      <div>
        <Loader2Icon class="size-4 animate-spin motion-reduce:animate-spin-slow" />
      </div>
    </template>
    <template #close-icon>
      <XIcon class="size-4" />
    </template>
  </Sonner>
</template>
