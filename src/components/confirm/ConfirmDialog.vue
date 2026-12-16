<script setup lang="ts">
import { computed } from 'vue'

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { useConfirmStore } from '@/stores/confirm'

// Single global confirmation dialog, bound to the confirm store. Any code can
// `await useConfirmStore().confirm(...)` and this renders the prompt.
//
// The confirm action is a plain Button (not reka's AlertDialogAction) so it
// resolves `true` deterministically — reka's auto-closing action would race with
// the `@update:open` handler and could resolve `false` on a confirm click.
// `AlertDialogCancel` is fine: both it and `@update:open` resolve `false`.
const confirmStore = useConfirmStore()

const status = computed(
  () => confirmStore.options.status ?? (confirmStore.options.destructive ? 'warning-2' : 'warning'),
)
</script>

<template>
  <AlertDialog :open="confirmStore.isOpen" @update:open="!$event && confirmStore.resolve(false)">
    <AlertDialogContent>
      <AlertDialogHeader :status>
        <AlertDialogTitle>{{ confirmStore.options.title }}</AlertDialogTitle>
        <AlertDialogDescription v-if="confirmStore.options.description">
          {{ confirmStore.options.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel @click="confirmStore.resolve(false)">
          {{ confirmStore.options.cancelText }}
        </AlertDialogCancel>
        <Button
          :variant="confirmStore.options.destructive ? 'destructive' : 'default'"
          @click="confirmStore.resolve(true)"
        >
          {{ confirmStore.options.confirmText }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
