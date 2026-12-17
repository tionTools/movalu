<script setup lang="ts">
import Votes from '@/components/Votes.vue'
</script>
<template>
  <div class="text-center">
    <p class="text-8xl font-light text-gray-200">200</p>
    <h1 class="mt-4 text-2xl font-medium text-gray-800">Coming soon</h1>

    <Votes target="header-votes" />
  </div>
  <section class="h-dvh bg-muted" />
  <section class="h-dvh" />
</template>
