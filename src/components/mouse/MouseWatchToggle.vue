<script setup lang="ts">
import { useMouseStore } from '@/stores/mouse'
import { useSocketStore } from '@/stores/socket'

const socketStore = useSocketStore()
const mouseStore = useMouseStore()
</script>

<template>
  <div v-if="socketStore.connected">
    <label for="mouse-watch">Show cursor</label>
    <input
      type="checkbox"
      id="mouse-watch"
      :checked="mouseStore.watching"
      @change="mouseStore.toggle"
    />
  </div>
</template>
