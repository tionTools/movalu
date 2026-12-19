<script setup lang="ts">
import { MousePointer2, MousePointer2Off, RefreshCw } from '@lucide/vue'
import { computed } from 'vue'

import { Avatar, spreadByAvatarColor } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { DotPulse } from '@/components/ui/dot-pulse'
import { cursorColorKey, useMouseStore } from '@/stores/mouse'
import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'

const AVATARS_MAX = 7

const socketStore = useSocketStore()
const presenceStore = usePresenceStore()
const mouseStore = useMouseStore()

const shown = computed(() =>
  spreadByAvatarColor(mouseStore.cursors.slice(0, AVATARS_MAX), cursorColorKey),
)
const rest = computed(() => mouseStore.cursors.length - shown.value.length)
</script>

<template>
  <div class="flex items-center gap-1 text-sm" data-slot="online-users">
    <template v-if="!socketStore.connected">
      <span class="flex items-center gap-1.5 px-1">
        <DotPulse status="offline" />
        <span>офлайн</span>
      </span>
      <Button
        variant="ghost"
        size="sm"
        icon
        :loading="socketStore.connecting"
        aria-label="Reconnect"
        @click="socketStore.reconnect()"
      >
        <RefreshCw />
      </Button>
    </template>

    <template v-else>
      <span v-if="!mouseStore.watching" class="flex items-center gap-1.5 px-1">
        <DotPulse status="online" />
        <span class="tabular-nums">{{ presenceStore.online ?? 0 }} онлайн</span>
      </span>
      <span v-else class="flex items-center px-1">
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
