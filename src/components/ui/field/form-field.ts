/** The value is typed by the form's schema, so it is erased here to bind onto any control. */
export interface FormFieldBinding {
  id: string
  modelValue: never
  'onUpdate:modelValue': (value: unknown) => void
  invalid: boolean
  'aria-describedby': string | undefined
  disabled?: boolean
  /** Set unless the field is `optional`. */
  'aria-required': true | undefined
}
