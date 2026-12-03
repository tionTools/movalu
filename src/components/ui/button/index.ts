import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg text-sm font-medium whitespace-nowrap transition-[color,background-color,box-shadow] outline-none focus-visible:outline-2 focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/80',
        destructive:
          'bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/20',
        outline:
          'bg-background text-foreground ring-1 ring-input ring-inset hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground',
        ghost:
          'text-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        lg: 'h-9 gap-1 px-1 [&>[data-slot=button-section]>svg:first-child]:ml-1.5 [&>[data-slot=button-section]>svg:last-child]:mr-1.5',
        default:
          'h-8 gap-1 px-1 [&>[data-slot=button-section]>svg:first-child]:ml-1.5 [&>[data-slot=button-section]>svg:last-child]:mr-1.5',
        sm: 'h-7 gap-1 px-1 [&>[data-slot=button-section]>svg:first-child]:ml-1 [&>[data-slot=button-section]>svg:last-child]:mr-1',
        xs: 'h-6 gap-0.5 px-0.5 text-xs [&>[data-slot=button-section]>svg:first-child]:ml-1.5 [&>[data-slot=button-section]>svg:last-child]:mr-1.5',
      },
      icon: {
        false: '**:data-[slot=button-content]:px-2',
        true: null,
      },
    },
    compoundVariants: [
      { size: 'lg', icon: true, class: 'size-9' },
      { size: 'default', icon: true, class: 'size-8' },
      { size: 'sm', icon: true, class: 'size-7' },
      { size: 'xs', icon: true, class: 'size-6' },
      { icon: true, class: '[&_svg:not([class*="size-"])]:size-4' },
      { icon: false, class: '[&_svg:not([class*="size-"])]:size-4' },
      {
        size: 'xs',
        icon: false,
        class: '[&>[data-slot=button-section]>svg:not([class*=size-])]:size-3',
      },
      { size: 'xs', icon: false, class: '**:data-[slot=button-content]:px-1.5' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      icon: false,
    },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
