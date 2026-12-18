import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as Avatar } from './Avatar.vue'
export { default as AvatarFallback } from './AvatarFallback.vue'
export { avatarColor, spreadByAvatarColor, useAvatarColor } from './useAvatarColor'
export { useAvatarInitials } from './useAvatarInitials'

export const avatarVariants = cva('relative flex shrink-0 rounded-full font-medium text-white', {
  variants: {
    size: {
      /** Only the colour: the online avatars, a visitor tag. */
      xs: 'size-3',
      /** A person: their picture, else initials, else an icon. */
      xl: 'size-9 text-sm leading-none [&_svg]:size-5',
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
  ],
  defaultVariants: { size: 'xs' },
})
export type AvatarVariants = VariantProps<typeof avatarVariants>
export type AvatarColor = NonNullable<AvatarVariants['color']>
