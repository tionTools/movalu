<script setup lang="ts">
import { watchEffect } from 'vue'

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
  logout: []
}>()

const authStore = useAuthStore()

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
    <AccountMenu @login="emit('login')" @settings="emit('settings')" @logout="emit('logout')" />
  </div>
</template>
