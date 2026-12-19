<script setup lang="ts">
import { watch } from 'vue'

import { useSocketStore } from '@/stores/socket'

import ConnectionStatus from '../ConnectionStatus.vue'

const props = defineProps<{ reconnecting: boolean }>()

const socketStore = useSocketStore()

// No server here: a reconnect "succeeds" after a moment, which hides the status.
socketStore.reconnect = () => {
  socketStore.$patch({ connecting: true })
  setTimeout(() => socketStore.$patch({ connecting: false, connected: true }), 1500)
}

watch(
  () => props.reconnecting,
  (reconnecting) => socketStore.$patch({ connected: false, connecting: reconnecting }),
  { immediate: true },
)
</script>

<template>
  <div class="flex p-4">
    <ConnectionStatus />
  </div>
</template>
