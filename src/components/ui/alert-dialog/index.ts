import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as AlertDialog } from './AlertDialog.vue'
export { default as AlertDialogAction } from './AlertDialogAction.vue'
export { default as AlertDialogBody } from './AlertDialogBody.vue'
export { default as AlertDialogCancel } from './AlertDialogCancel.vue'
export { default as AlertDialogContent } from './AlertDialogContent.vue'
export { default as AlertDialogDescription } from './AlertDialogDescription.vue'
export { default as AlertDialogFooter } from './AlertDialogFooter.vue'
export { default as AlertDialogHeader } from './AlertDialogHeader.vue'
export { default as AlertDialogTitle } from './AlertDialogTitle.vue'
export { default as AlertDialogTrigger } from './AlertDialogTrigger.vue'

export type AlertDialogStatus = 'success' | 'info' | 'warning' | 'warning-2' | 'failed'

export const alertDialogFooterVariants = cva('flex w-full gap-2', {
  variants: {
    variant: {
      default: 'flex-row items-center justify-end p-5',
      start: 'flex-row items-center justify-start p-5',
      stack: 'flex-col items-stretch px-5 pt-6 pb-5',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})
export type AlertDialogFooterVariants = VariantProps<typeof alertDialogFooterVariants>
