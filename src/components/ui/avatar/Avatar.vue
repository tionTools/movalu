<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { AvatarImage, AvatarRoot } from 'reka-ui'
import { computed } from 'vue'

import { cn } from '@/lib/utils'

import type { AvatarColor } from '.'

import { avatarVariants } from '.'
import AvatarFallback from './AvatarFallback.vue'
import { useAvatarColor } from './useAvatarColor'

const props = defineProps<{
  class?: HTMLAttributes['class']
  id?: KeyUser
  color?: AvatarColor
  src?: string
}>()

const idColor = useAvatarColor(() => props.id)

const rootClass = computed(() =>
  cn(avatarVariants({ color: props.color ?? idColor.value ?? 'blue' }), props.class),
)
</script>

<template>
  <AvatarRoot :class="rootClass" data-slot="avatar">
    <AvatarImage
      v-if="props.src"
      :src="props.src"
      alt=""
      referrerpolicy="no-referrer"
      class="size-full rounded-full object-cover"
    />
    <AvatarFallback />
  </AvatarRoot>
</template>
