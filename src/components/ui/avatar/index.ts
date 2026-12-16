import type { VariantProps } from 'class-variance-authority'

import { cva } from 'class-variance-authority'

export { default as Avatar } from './Avatar.vue'
export { default as AvatarFallback } from './AvatarFallback.vue'
export { avatarColor, spreadByAvatarColor, useAvatarColor } from './useAvatarColor'

export const avatarVariants = cva('relative flex size-3 shrink-0 rounded-full', {
  variants: {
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
})
export type AvatarVariants = VariantProps<typeof avatarVariants>
export type AvatarColor = NonNullable<AvatarVariants['color']>
