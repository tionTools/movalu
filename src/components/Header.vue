<script setup lang="ts">
import MouseWatchToggle from '@/components/mouse/MouseWatchToggle.vue'
import AuthPanel from '@/components/AuthPanel.vue'
import Presence from '@/components/Presence.vue'
import Votes from '@/components/Votes.vue'
import ThemeToggle from '@/components/theme/ThemeToggle.vue'
</script>

<template>
  <header class="relative z-10 flex items-center justify-between p-4">
    <AuthPanel />
    <MouseWatchToggle />
    <Presence />
    <Votes target="header-votes" />
    <ThemeToggle />
  </header>
</template>
