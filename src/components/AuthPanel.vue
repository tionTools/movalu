<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div>
    <!-- <p v-if="isAuthorized">Current user: {{ userId }}</p> -->
    <!-- <p v-else>Not authorized</p> -->

    <p v-if="authStore.error">Error: {{ authStore.error }}</p>

    <button
      v-if="authStore.authorized === false"
      type="button"
      :disabled="authStore.pending"
      @click="authStore.login('token')"
    >
      {{ authStore.pending ? 'Logging in...' : 'Login' }}
    </button>
    <button
      v-if="authStore.authorized"
      type="button"
      :disabled="authStore.pending"
      @click="authStore.logout()"
    >
      {{ authStore.pending ? 'Logging out...' : 'Logout' }}
    </button>
  </div>
</template>
