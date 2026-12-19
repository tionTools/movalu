import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as Input } from './Input.vue'

const hostBase =
  'flex w-full min-w-0 items-center rounded-lg bg-input-background py-0 text-sm ring-1 ring-input transition-[color,box-shadow] ring-inset not-has-aria-invalid:hover:ring-input-hovered has-aria-invalid:ring-destructive has-[input:autofill:not(:focus-visible)]:outline-2 has-[input:autofill:not(:focus-visible)]:-outline-offset-2 has-[input:autofill:not(:focus-visible)]:outline-input has-[input:autofill:not(:focus-visible)]:outline-solid has-aria-invalid:has-[input:autofill:not(:focus-visible)]:outline-destructive has-[input:disabled]:pointer-events-none has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-input-background-disabled has-[input:disabled]:opacity-50'

const hostFocus =
  'has-[input:focus-visible]:outline-3 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-solid has-aria-invalid:has-[input:focus-visible]:outline-destructive'

export const inputVariants = cva(`${hostBase} ${hostFocus}`, {
  variants: {
    size: {
      default: 'h-9',
      sm: 'h-8',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

export type InputVariants = VariantProps<typeof inputVariants>
