<script setup lang="ts">
import { DotPulse } from '@/components/ui/dot-pulse'
import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'
import { UsersRound } from '@lucide/vue'

defineProps<{ pulse?: boolean }>()

const socketStore = useSocketStore()
const presenceStore = usePresenceStore()
</script>

<template>
  <span
    v-if="socketStore.connected"
    class="flex items-center gap-1.5 px-1 text-sm"
    data-slot="online-count"
  >
    <DotPulse status="online" :pulse="pulse" />
    <span class="tabular-nums">{{ presenceStore.online ?? 0 }}</span>
    <span class="sr-only">онлайн</span>
    <UsersRound size="12" class="text-muted-foreground" aria-hidden="true" />
  </span>
</template>
