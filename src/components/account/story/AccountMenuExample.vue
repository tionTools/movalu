<script setup lang="ts">
import { watchEffect } from 'vue'

import { ConfirmDialog } from '@/components/confirm'
import { useAuthStore } from '@/stores/auth'

import AccountMenu from '../AccountMenu.vue'

const props = defineProps<{
  state: 'checking' | 'guest' | 'authorized'
  name?: string
  avatar?: string
}>()

const emit = defineEmits<{
  login: []
  settings: []
}>()

const authStore = useAuthStore()

// No server here: logging out just waits and turns the visitor into a guest.
authStore.logout = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  authStore.$patch({ authorized: false, name: undefined, avatar: undefined })
}

watchEffect(() => {
  authStore.$patch({
    checking: props.state === 'checking',
    authorized: props.state === 'authorized',
    name: props.name,
    avatar: props.avatar,
  })
})
</script>

<template>
  <div class="flex justify-end p-4">
    <AccountMenu @login="emit('login')" @settings="emit('settings')" />
  </div>
  <ConfirmDialog />
</template>
