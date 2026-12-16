<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import logo from '@/assets/ua-logo.svg'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <img :src="logo" alt="Movalution" :class="cn(props.class)" data-slot="logo" />
</template>
