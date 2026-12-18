<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { useContractsStore } from '@/stores/contracts'

const contractsStore = useContractsStore()

function reload() {
  window.location.reload()
}
</script>

<template>
  <AlertDialog :open="contractsStore.mismatch">
    <AlertDialogContent>
      <AlertDialogHeader status="info">
        <AlertDialogTitle>Movalution has been updated</AlertDialogTitle>
        <AlertDialogDescription>
          Reload the page to keep voting and see who is online.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <Button @click="reload">Reload</Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
