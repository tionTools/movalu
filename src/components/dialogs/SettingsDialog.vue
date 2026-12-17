<script setup lang="ts">
import { watch } from 'vue'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useDialog } from '@/composables/useDialog'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const { isOpen, close } = useDialog('settings')

watch(
  () => authStore.authorized,
  (authorized) => {
    if (!authorized) close()
  },
)
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Settings</DialogTitle>
        <DialogDescription>Your account settings come later.</DialogDescription>
      </DialogHeader>
    </DialogContent>
  </Dialog>
</template>
