<script setup lang="ts">
import { computed } from 'vue'

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { useConfirmStore } from '@/stores/confirm'

// The confirm action is a plain Button (not reka's AlertDialogAction): reka's action closes on
// click and would race `accept()`, which closes only once the action has succeeded.
const confirmStore = useConfirmStore()

const status = computed(
  () => confirmStore.options.status ?? (confirmStore.options.destructive ? 'warning-2' : 'warning'),
)
</script>

<template>
  <AlertDialog :open="confirmStore.isOpen" @update:open="!$event && confirmStore.dismiss()">
    <AlertDialogContent>
      <AlertDialogHeader :status>
        <AlertDialogTitle>{{ confirmStore.options.title }}</AlertDialogTitle>
        <AlertDialogDescription v-if="confirmStore.options.description">
          {{ confirmStore.options.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogBody v-if="confirmStore.error">
        <p role="alert" class="text-sm text-destructive">{{ confirmStore.error }}</p>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel
          v-if="confirmStore.options.cancelText"
          :disabled="confirmStore.pending"
          @click="confirmStore.dismiss()"
        >
          {{ confirmStore.options.cancelText }}
        </AlertDialogCancel>
        <Button
          :variant="confirmStore.options.destructive ? 'destructive' : 'default'"
          :loading="confirmStore.pending"
          @click="confirmStore.accept()"
        >
          {{ confirmStore.options.confirmText }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
