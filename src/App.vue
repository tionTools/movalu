<script setup lang="ts">
import { ConfirmDialog } from '@/components/confirm'
import { Toaster } from '@/components/ui/sonner'
import { useColorScheme } from '@/lib/composables/useColorScheme'

useColorScheme()
</script>

<template>
  <RouterView />
  <ConfirmDialog />
  <Teleport to="body">
    <Toaster position="top-right" />
  </Teleport>
</template>
