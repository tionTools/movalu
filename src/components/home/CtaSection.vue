<script setup lang="ts">
import { ArrowDown } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'

import { ALPHABET_SECTION_ID } from './AlphabetSection.vue'

const { t } = useI18n()

function goToAlphabet() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document
    .getElementById(ALPHABET_SECTION_ID)
    ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <section
    class="container flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center gap-6 py-16 text-center"
  >
    <h1 class="max-w-2xl text-4xl font-medium text-balance sm:text-5xl">
      Choose how Ukrainian is written in Latin letters
    </h1>
    <p class="max-w-xl text-lg text-balance text-muted-foreground">
      Vote for a Latin variant of every letter or propose your own. The community decides.
    </p>
    <Button size="lg" @click="goToAlphabet">
      {{ t('home.toAlphabet') }}
      <template #trailingIcon><ArrowDown /></template>
    </Button>
  </section>
</template>
