<script setup lang="ts">
import { watch } from 'vue'

import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'

import OnlineCount from '../OnlineCount.vue'

const props = defineProps<{ online: number; pulse: boolean }>()

const socketStore = useSocketStore()
const presenceStore = usePresenceStore()

watch(
  () => props.online,
  (online) => {
    socketStore.$patch({ connected: true })
    presenceStore.$patch({ online })
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex p-4">
    <OnlineCount :pulse="pulse" />
  </div>
</template>
