<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'

import { LoaderCircle } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

import type { ButtonVariants } from '.'

import { buttonVariants } from '.'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  // Literal `boolean` (not ButtonVariants['icon']): compiler-sfc can't resolve cva's
  // conditional types, and without a Boolean runtime type a bare `icon` attribute
  // passes "" — which cva matches as the `false` branch.
  icon?: boolean
  class?: HTMLAttributes['class']
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
  icon: false,
})

const nativeType = computed(() =>
  props.as === 'button' && !props.asChild ? (props.type ?? 'button') : props.type,
)

const slots = defineSlots<{
  default?: () => unknown
  leadingIcon?: () => unknown
  trailingIcon?: () => unknown
}>()
</script>

<template>
  <Primitive
    :aria-busy="loading || undefined"
    :as
    :asChild
    :class="cn(buttonVariants({ variant, size, icon }), props.class)"
    :data-size="size"
    :data-variant="variant"
    :disabled="disabled || loading || undefined"
    :type="nativeType"
    data-slot="button"
  >
    <template v-if="icon">
      <LoaderCircle v-if="loading" class="animate-spin" />
      <slot v-else />
    </template>

    <span v-else class="flex items-center" data-slot="button-section">
      <!-- Loading replaces the leading icon (or leads when the button has no icon slots at all) -->
      <LoaderCircle
        v-if="loading && (slots.leadingIcon || !slots.trailingIcon)"
        class="animate-spin"
      />
      <slot v-else name="leadingIcon" />

      <span v-if="slots.default" data-slot="button-content">
        <slot />
      </span>

      <LoaderCircle v-if="loading && slots.trailingIcon" class="animate-spin" />
      <slot v-else name="trailingIcon" />
    </span>
  </Primitive>
</template>
