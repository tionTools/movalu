<script setup lang="ts">
import { ref } from 'vue'
import { useSocketStore } from '@/stores/socket'
import { voteResultSchema } from '@movalution/contracts'
import type { ChangeInput, Target } from '@movalution/contracts'

const props = defineProps<{
  target: Target
}>()

const socketStore = useSocketStore()
const pending = ref(false)
const message = ref<string | null>(null)

async function cast(option: ChangeInput['option']) {
  const socket = socketStore.socket
  if (!socket) return

  const input: ChangeInput = {
    target: props.target,
    action: 'cast',
    option,
  }

  pending.value = true
  message.value = null

  try {
    const result = voteResultSchema.safeParse(
      await socket.timeout(5000).emitWithAck('vote:cast', input),
    )

    if (!result.success) message.value = 'Unexpected server response'
    else if (result.data.ok) message.value = null
    else if (result.data.code === 401) message.value = 'Log in to vote'
    else message.value = 'The vote was rejected'
  } catch {
    message.value = 'The server did not answer'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="flex items-center gap-2">
    <button type="button" :disabled="!socketStore.connected || pending" @click="cast('+')">
      +
    </button>
    <button type="button" :disabled="!socketStore.connected || pending" @click="cast('-')">
      -
    </button>
    <span v-if="message" class="text-sm text-destructive" role="status">{{ message }}</span>
  </div>
</template>
