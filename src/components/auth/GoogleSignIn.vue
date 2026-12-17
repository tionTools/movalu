<script setup lang="ts">
import { GOOGLE_CLIENT_ID } from '@movalution/contracts'
import { useScriptTag } from '@vueuse/core'
import { onMounted, useTemplateRef } from 'vue'

const emit = defineEmits<{
  credential: [credential: string]
}>()

const button = useTemplateRef<HTMLElement>('button')

const { load } = useScriptTag('https://accounts.google.com/gsi/client', undefined, {
  manual: true,
})

onMounted(async () => {
  await load()
  if (!button.value) return
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: ({ credential }) => emit('credential', credential),
  })
  google.accounts.id.renderButton(button.value, {
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    width: 320,
  })
})
</script>

<template>
  <div ref="button" class="flex justify-center" data-slot="google-sign-in" />
</template>
