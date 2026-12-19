<script setup lang="ts">
import { watch } from 'vue'

import ProfileForm from '@/components/account/ProfileForm.vue'
import { FormDialog } from '@/components/form-dialog'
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
  <FormDialog :open="isOpen" @close="close">
    <template #title>Settings</template>
    <ProfileForm @saved="close" />
  </FormDialog>
</template>
