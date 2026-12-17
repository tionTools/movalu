<script setup lang="ts">
import type { AuthProvider } from '@movalution/contracts'
import { watch } from 'vue'

import GoogleSignIn from '@/components/auth/GoogleSignIn.vue'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useDialog } from '@/composables/useDialog'
import { useAuthStore } from '@/stores/auth'

const emit = defineEmits<{
  login: [provider: AuthProvider, token: string]
}>()

const authStore = useAuthStore()
const { isOpen, close } = useDialog('login')

watch(
  () => authStore.authorized,
  (authorized) => {
    if (authorized) close()
  },
)
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Log in to Movalution</DialogTitle>
        <DialogDescription
          >Log in to vote for letters and propose your own variants.</DialogDescription
        >
      </DialogHeader>
      <GoogleSignIn @credential="emit('login', 'google', $event)" />
      <p v-if="authStore.error" role="alert" class="text-sm text-destructive">
        {{ authStore.error }}
      </p>
    </DialogContent>
  </Dialog>
</template>
