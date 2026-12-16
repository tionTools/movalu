<script setup lang="ts">
import { ConfirmDialog } from '@/components/confirm'
import { useColorScheme } from '@/lib/composables/useColorScheme'

useColorScheme()
</script>

<template>
  <RouterView />
  <ConfirmDialog />
</template>
