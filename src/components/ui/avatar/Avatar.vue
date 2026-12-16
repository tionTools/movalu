<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { AvatarRoot } from 'reka-ui'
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
}>()

const idColor = useAvatarColor(() => props.id)

const rootClass = computed(() =>
  cn(avatarVariants({ color: props.color ?? idColor.value ?? 'blue' }), props.class),
)
</script>

<template>
  <AvatarRoot :class="rootClass" data-slot="avatar">
    <AvatarFallback />
  </AvatarRoot>
</template>
