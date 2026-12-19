<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { useVModel } from '@vueuse/core'

import { cn } from '@/lib/utils'

import { inputVariants, type InputVariants } from '.'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes['class']
  size?: InputVariants['size']
  invalid?: boolean
  /** Free text (a description, a title): spellcheck and capitalise it. */
  prose?: boolean
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})

const IDENTIFIER_HINTS = {
  autocomplete: 'off',
  spellcheck: false,
  autocapitalize: 'off',
  autocorrect: 'off',
} as const
const PROSE_HINTS = {
  autocomplete: 'off',
  spellcheck: true,
  autocapitalize: 'sentences',
  autocorrect: 'on',
} as const

const slots = defineSlots<{
  leading?: () => unknown
  trailing?: () => unknown
}>()
</script>

<template>
  <div
    :class="
      cn(
        inputVariants({ size: props.size }),
        slots.leading && 'pl-2.5',
        slots.trailing && 'pr-2.5',
        props.class,
      )
    "
    data-slot="input"
  >
    <span
      v-if="slots.leading"
      class="flex shrink-0 items-center gap-2 text-muted-foreground [&_svg]:size-4"
    >
      <slot name="leading" />
    </span>
    <input
      v-bind="{ ...(props.prose ? PROSE_HINTS : IDENTIFIER_HINTS), ...$attrs }"
      v-model="modelValue"
      :aria-invalid="props.invalid || ($attrs['aria-invalid'] as boolean | undefined) || undefined"
      :class="
        cn(
          'h-full min-w-0 flex-1 cursor-[inherit] bg-transparent py-0 outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground',
          slots.leading ? 'pl-2' : 'pl-3',
          slots.trailing ? 'pr-1.5' : 'pr-2',
        )
      "
    />
    <span
      v-if="slots.trailing"
      class="flex shrink-0 items-center gap-2 text-muted-foreground [&_svg]:size-4"
    >
      <slot name="trailing" />
    </span>
  </div>
</template>
