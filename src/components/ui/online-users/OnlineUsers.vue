<script setup lang="ts">
import type { Cursor, OnlineCount } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

import { MousePointer2, MousePointer2Off } from '@lucide/vue'
import { computed, watch } from 'vue'

import { Avatar, spreadByAvatarColor } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { ONLINE_AVATARS_MAX } from '.'

const props = defineProps<{
  class?: HTMLAttributes['class']
  online: OnlineCount
  cursors?: Cursor[]
}>()

const watching = defineModel<boolean>('watching', { default: false })

const empty = computed(() => props.online === 0)

watch(
  empty,
  (isEmpty) => {
    if (isEmpty) watching.value = false
  },
  { immediate: true },
)

const cursors = computed(() => props.cursors ?? [])
const shown = computed(() =>
  spreadByAvatarColor(cursors.value.slice(0, ONLINE_AVATARS_MAX), (cursor) => cursor.id),
)
const rest = computed(() => cursors.value.length - shown.value.length)
</script>

<template>
  <div :class="cn('flex items-center gap-1 text-sm', props.class)" data-slot="online-users">
    <span v-if="!watching" class="flex items-center gap-1.5 px-1">
      <span class="relative flex size-2" aria-hidden="true">
        <span
          v-if="!empty"
          class="absolute inline-flex size-full rounded-full bg-indicator-online opacity-75 motion-safe:animate-ping"
        />
        <span
          :class="
            cn(
              'relative inline-flex size-2 rounded-full',
              empty ? 'bg-muted-foreground' : 'bg-indicator-online',
            )
          "
        />
      </span>
      <span class="tabular-nums">{{ props.online }} онлайн</span>
    </span>
    <span v-else class="flex items-center px-1">
      <span class="flex -space-x-1">
        <Avatar
          v-for="user in shown"
          :id="user.id"
          :key="user.id"
          class="ring-2 ring-border-inverted"
        />
      </span>
      <span v-if="rest > 0" class="ml-1 text-xs tabular-nums text-muted-foreground"
        >+{{ rest }}</span
      >
    </span>
    <Button
      variant="ghost"
      size="sm"
      icon
      :disabled="empty"
      :aria-pressed="watching"
      :aria-label="watching ? 'Hide cursors' : 'Show cursors'"
      @click="watching = !watching"
    >
      <MousePointer2Off v-if="watching" />
      <MousePointer2 v-else />
    </Button>
  </div>
</template>
