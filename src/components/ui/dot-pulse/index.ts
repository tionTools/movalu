import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as DotPulse } from './DotPulse.vue'

export const dotPulseVariants = cva('', {
  variants: {
    status: {
      online: 'bg-indicator-online',
      offline: 'bg-indicator-offline',
    },
  },
  defaultVariants: { status: 'online' },
})

export type DotPulseVariants = VariantProps<typeof dotPulseVariants>
