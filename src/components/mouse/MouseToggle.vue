<script setup lang="ts">
import { MousePointer2, MousePointer2Off } from '@lucide/vue'
import { computed } from 'vue'

import { Avatar, spreadByAvatarColor } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useSocketStore } from '@/stores/socket'

import { cursorColorKey, useMouseStore } from '@/stores/mouse'

const AVATARS_MAX = 7

const socketStore = useSocketStore()
const mouseStore = useMouseStore()

const shown = computed(() =>
  spreadByAvatarColor(mouseStore.cursors.slice(0, AVATARS_MAX), cursorColorKey),
)
const rest = computed(() => mouseStore.cursors.length - shown.value.length)
</script>

<template>
  <!-- The slot renders whatever the socket's state: a feature store in it must exist before the
       socket connects, or it misses the first broadcast. -->
  <div class="flex items-center gap-1 text-sm" data-slot="mouse-toggle">
    <slot v-if="!mouseStore.watching" />
    <template v-if="socketStore.connected">
      <span v-if="mouseStore.watching" class="flex items-center px-1">
        <span class="flex -space-x-1">
          <Avatar
            v-for="cursor in shown"
            :id="cursorColorKey(cursor)"
            :key="cursor.id"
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
        :aria-pressed="mouseStore.watching"
        :aria-label="mouseStore.watching ? 'Hide cursors' : 'Show cursors'"
        @click="mouseStore.toggle()"
      >
        <MousePointer2Off v-if="mouseStore.watching" />
        <MousePointer2 v-else />
      </Button>
    </template>
  </div>
</template>
