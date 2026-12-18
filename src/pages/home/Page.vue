<script setup lang="ts">
import AlphabetSection from '@/components/home/AlphabetSection.vue'
import CtaSection from '@/components/home/CtaSection.vue'
import Votes from '@/components/Votes.vue'
</script>
<template>
  <CtaSection />
  <AlphabetSection />
  <div class="text-center">
    <Votes target="header-votes" />
  </div>
</template>
