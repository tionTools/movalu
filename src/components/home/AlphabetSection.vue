<script lang="ts">
export const ALPHABET_SECTION_ID = 'alphabet'
</script>

<script setup lang="ts">
import { APOSTROPHE, AlphabetGrid, UKRAINIAN_LETTERS } from '@/components/ui/alphabet'

const cells = [...UKRAINIAN_LETTERS, APOSTROPHE]
</script>

<template>
  <!-- scroll-mt-16: scrolling down hides the top bar, so only the h-16 header stays over it. -->
  <section :id="ALPHABET_SECTION_ID" class="container scroll-mt-16 py-4">
    <AlphabetGrid class="[--alphabet-height:calc(100svh-4rem-2rem)]">
      <div
        v-for="cell in cells"
        :key="cell"
        class="grid place-items-center rounded-lg ring-1 ring-border @container-size"
      >
        <span class="text-[min(50cqw,50cqh)] leading-none">{{ cell }}</span>
      </div>
    </AlphabetGrid>
  </section>
</template>
