<script setup lang="ts">
import { watch } from 'vue'

import { Button } from '@/components/ui/button'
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
  login: []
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
      <Button variant="outline" :disabled="authStore.pending" @click="emit('login')"
        >Test login</Button
      >
      <p v-if="authStore.error" role="alert" class="text-sm text-destructive">
        {{ authStore.error }}
      </p>
    </DialogContent>
  </Dialog>
</template>
