<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { User } from '@lucide/vue'
import { AvatarImage, AvatarRoot } from 'reka-ui'
import { computed } from 'vue'

import { cn } from '@/lib/utils'

import type { AvatarColor, AvatarVariants } from '.'

import { avatarColor, avatarVariants } from '.'
import AvatarFallback from './AvatarFallback.vue'
import { useAvatarColor } from './useAvatarColor'
import { useAvatarInitials } from './useAvatarInitials'

const props = defineProps<{
  class?: HTMLAttributes['class']
  size?: AvatarVariants['size']
  /** Picks the colour, so a visitor's avatar and cursor match. */
  id?: KeyUser
  color?: AvatarColor
  /** `xl` only. */
  src?: string
  /** `xl` only: initials when there is no picture, and the colour when there is no `id`. */
  name?: string
}>()

const idColor = useAvatarColor(() => props.id)
const initials = useAvatarInitials(() => props.name)
const isXl = computed(() => props.size === 'xl')

const rootClass = computed(() =>
  cn(
    avatarVariants({
      size: props.size,
      color: props.color ?? idColor.value ?? (props.name ? avatarColor(props.name) : 'blue'),
    }),
    props.class,
  ),
)
</script>

<template>
  <AvatarRoot :class="rootClass" data-slot="avatar">
    <template v-if="isXl">
      <AvatarImage
        v-if="props.src"
        :src="props.src"
        alt=""
        referrerpolicy="no-referrer"
        class="size-full rounded-full object-cover"
      />
      <AvatarFallback>
        <template v-if="initials">{{ initials }}</template>
        <User v-else />
      </AvatarFallback>
    </template>
  </AvatarRoot>
</template>
