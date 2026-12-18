<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { computed } from 'vue'

import { Button } from '@/components/ui/button'
import { useColorScheme } from '@/lib/composables/useColorScheme'

const { scheme, toggle } = useColorScheme()

const label = computed(() =>
  scheme.value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
)
</script>

<template>
  <Button :aria-label="label" :title="label" icon variant="ghost" size="sm" @click="toggle">
    <Moon v-if="scheme === 'dark'" />
    <Sun v-else />
  </Button>
</template>
