<script setup lang="ts">
import { RefreshCw } from '@lucide/vue'

import { Button } from '@/components/ui/button'
import { DotPulse } from '@/components/ui/dot-pulse'
import { useSocketStore } from '@/stores/socket'

const socketStore = useSocketStore()
</script>

<template>
  <div
    v-if="!socketStore.connected && !socketStore.paused"
    class="flex items-center gap-1 text-sm"
    data-slot="connection-status"
  >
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
  </div>
</template>
