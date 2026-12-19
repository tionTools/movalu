<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed } from 'vue'

import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
  errors?: Array<string | { message: string | undefined } | undefined>
  /** For an error its control reads through `aria-describedby`, as `FormField`'s does. */
  silent?: boolean
}>()

const slots = defineSlots<{ default?: () => unknown }>()

const content = computed(() => {
  if (!props.errors || props.errors.length === 0) return null

  const uniqueErrors = [
    ...new Map(
      props.errors.filter(Boolean).map((error) => {
        const message = typeof error === 'string' ? error : error?.message
        return [message, error]
      }),
    ).values(),
  ]

  if (uniqueErrors.length === 1 && uniqueErrors[0]) {
    return typeof uniqueErrors[0] === 'string' ? uniqueErrors[0] : uniqueErrors[0].message
  }

  return uniqueErrors.map((error) => (typeof error === 'string' ? error : error?.message))
})

// Only render when there is something to show. `content` can be an empty array
// (all errors filtered out), which is truthy — guarding on it directly would
// render an empty alert div and reserve the parent's gap with no error present.
const isVisible = computed(() => {
  if (slots.default) return true
  const value = content.value
  if (typeof value === 'string') return value.length > 0
  if (Array.isArray(value)) return value.length > 0
  return false
})
</script>

<template>
  <div
    v-if="isVisible"
    :class="cn('text-sm font-normal text-destructive', props.class)"
    :role="props.silent ? undefined : 'alert'"
    data-slot="field-error"
  >
    <slot v-if="slots.default" />

    <template v-else-if="typeof content === 'string'">
      {{ content }}
    </template>

    <ul v-else-if="Array.isArray(content)" class="ml-4 flex list-disc flex-col gap-1">
      <li v-for="(error, index) in content" :key="index">
        {{ error }}
      </li>
    </ul>
  </div>
</template>
