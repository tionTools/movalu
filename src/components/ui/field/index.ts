import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export const fieldVariants = cva(
  'group/field flex w-full gap-2 data-[invalid=true]:text-destructive',
  {
    variants: {
      orientation: {
        vertical: ['flex-col *:w-full [&>.sr-only]:w-auto'],
        horizontal: [
          'flex-row items-center',
          '*:data-[slot=field-label]:flex-auto',
          'has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
        ],
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
)

export type FieldVariants = VariantProps<typeof fieldVariants>

export { default as Field } from './Field.vue'
export { default as FieldDescription } from './FieldDescription.vue'
export { default as FieldError } from './FieldError.vue'
export { default as FieldLabel } from './FieldLabel.vue'
export { default as FieldSet } from './FieldSet.vue'
export type { FormFieldBinding } from './form-field'
export { default as FormField } from './FormField.vue'
export { useFieldError } from './useFieldError'
export { useFieldSetDisabled } from './useFieldSetDisabled'
