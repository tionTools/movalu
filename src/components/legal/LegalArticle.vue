<script setup lang="ts">
defineProps<{
  title: string
  /** ISO date the text last changed. */
  updated: string
}>()
</script>

<template>
  <article
    class="container max-w-3xl py-12 text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-foreground [&_li]:mt-1 [&_p]:mt-3 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6"
  >
    <h1 class="text-3xl font-medium text-foreground">{{ title }}</h1>
    <p class="text-sm">
      Last updated: <time :datetime="updated">{{ updated }}</time>
    </p>
    <slot />
  </article>
</template>
