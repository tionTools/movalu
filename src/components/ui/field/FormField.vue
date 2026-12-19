<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { useField, useIsSubmitting, useSubmitCount } from 'vee-validate'
import { computed, nextTick, useId, useTemplateRef, watch } from 'vue'

import type { FieldVariants } from '.'
import type { FormFieldBinding } from './form-field'

import Field from './Field.vue'
import FieldDescription from './FieldDescription.vue'
import FieldError from './FieldError.vue'
import FieldLabel from './FieldLabel.vue'

const {
  name,
  label,
  optional = false,
  description,
  id: idProp,
  errors: extraErrors = [],
  orientation,
  disabled = false,
  labelClass,
  class: class_,
} = defineProps<{
  name: string
  label?: string
  optional?: boolean
  description?: string
  id?: string
  /** Errors from outside the schema, shown after the field's own. */
  errors?: Array<string | undefined>
  orientation?: FieldVariants['orientation']
  disabled?: boolean
  labelClass?: HTMLAttributes['class']
  class?: HTMLAttributes['class']
}>()

const slots = defineSlots<{
  default: (props: { field: FormFieldBinding; invalid: boolean }) => unknown
  description?: () => unknown
}>()

// Forms swap fields in and out (skeletons, v-if) and still submit their values.
const { value, errorMessage, setValue } = useField<unknown>(() => name, undefined, {
  keepValueOnUnmount: true,
})
const submitCount = useSubmitCount()
const isSubmitting = useIsSubmitting()
const submitted = computed(() => submitCount.value > 0)

const generatedId = useId()
const id = computed(() => idProp ?? generatedId)
const isHorizontal = computed(() => orientation === 'horizontal')
const allErrors = computed(() => (submitted.value ? [errorMessage.value, ...extraErrors] : []))
const invalid = computed(() => allErrors.value.some(Boolean))
// The slots object isn't reactive; the rendered description is.
const descriptionElement = useTemplateRef('description')
const hasDescription = computed(() => descriptionElement.value != null)
const descriptionId = computed(() => `${id.value}-description`)
const errorId = computed(() => `${id.value}-error`)
const describedBy = computed(
  () =>
    [hasDescription.value && descriptionId.value, invalid.value && errorId.value]
      .filter(Boolean)
      .join(' ') || undefined,
)

const field = computed(
  () =>
    ({
      id: id.value,
      modelValue: value.value,
      'onUpdate:modelValue': (next: unknown) => setValue(next, submitted.value),
      invalid: invalid.value,
      'aria-describedby': describedBy.value,
      ...(disabled && { disabled }),
      'aria-required': optional || isHorizontal.value ? undefined : true,
    }) as FormFieldBinding,
)

const root = useTemplateRef<{ $el: HTMLElement }>('root')
watch(isSubmitting, async (now, before) => {
  if (now || !before || !invalid.value) return
  await nextTick()
  const element = root.value?.$el
  if (element == null) return
  const scope = element.closest('form') ?? document
  if (scope.querySelector('[data-slot="field"][data-invalid]') !== element) return
  const control =
    document.getElementById(id.value) ??
    element.querySelector<HTMLElement>('input, textarea, select, button')
  control?.focus()
})
</script>

<template>
  <Field
    ref="root"
    :class="[{ 'flex-wrap': isHorizontal }, class_]"
    :data-invalid="invalid || undefined"
    :orientation
  >
    <FieldLabel v-if="label" :class="labelClass" :for="id" :optional>{{ label }}</FieldLabel>
    <slot :field :invalid />
    <FieldDescription
      v-if="slots.description || description"
      :id="descriptionId"
      ref="description"
      :class="{ 'basis-full': isHorizontal }"
    >
      <slot name="description">{{ description }}</slot>
    </FieldDescription>
    <FieldError :id="errorId" :class="{ 'basis-full': isHorizontal }" :errors="allErrors" silent />
  </Field>
</template>
