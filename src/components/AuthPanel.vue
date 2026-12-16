<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const { error, pending, authorized } = storeToRefs(authStore)
</script>

<template>
  <div>
    <!-- <p v-if="isAuthorized">Current user: {{ userId }}</p> -->
    <!-- <p v-else>Not authorized</p> -->

    <p v-if="error">Error: {{ error }}</p>

    <button
      v-if="authorized === false"
      type="button"
      :disabled="pending"
      @click="authStore.login('token')"
    >
      {{ pending ? 'Logging in...' : 'Login' }}
    </button>
    <button v-if="authorized" type="button" :disabled="pending" @click="authStore.logout()">
      {{ pending ? 'Logging out...' : 'Logout' }}
    </button>
  </div>
</template>
