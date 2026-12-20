import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as Avatar } from './Avatar.vue'
export { default as AvatarFallback } from './AvatarFallback.vue'
export { avatarColor, spreadByAvatarColor, useAvatarColor } from './useAvatarColor'
export { useAvatarInitials } from './useAvatarInitials'

export const avatarVariants = cva(
  'relative flex shrink-0 rounded-full font-medium text-white ring-2',
  {
    variants: {
      size: {
        /**
         * Only the colour: the online avatars, a visitor tag. Ringed in the page background to part
         * a stack; on another surface pass its ring colour (`ring-popover`).
         */
        xs: 'size-3 ring-background',
        /** A person: their picture, else initials, else an icon. Ringed in their colour, so it shows around a picture. */
        xl: 'size-7 text-sm leading-none [&_svg]:size-5',
      },
      color: {
        brown: 'bg-avatar-brown',
        orange: 'bg-avatar-orange',
        yellow: 'bg-avatar-yellow',
        green: 'bg-avatar-green',
        blue: 'bg-avatar-blue',
        purple: 'bg-avatar-purple',
        pink: 'bg-avatar-pink',
        red: 'bg-avatar-red',
      },
    },
    compoundVariants: [
      // The two light hues need dark text.
      { color: ['yellow', 'pink'], class: 'text-black/75' },
      { size: 'xl', color: 'brown', class: 'ring-avatar-brown' },
      { size: 'xl', color: 'orange', class: 'ring-avatar-orange' },
      { size: 'xl', color: 'yellow', class: 'ring-avatar-yellow' },
      { size: 'xl', color: 'green', class: 'ring-avatar-green' },
      { size: 'xl', color: 'blue', class: 'ring-avatar-blue' },
      { size: 'xl', color: 'purple', class: 'ring-avatar-purple' },
      { size: 'xl', color: 'pink', class: 'ring-avatar-pink' },
      { size: 'xl', color: 'red', class: 'ring-avatar-red' },
    ],
    defaultVariants: { size: 'xs' },
  },
)
export type AvatarVariants = VariantProps<typeof avatarVariants>
export type AvatarColor = NonNullable<AvatarVariants['color']>
