<script setup lang="ts">
import { ref } from 'vue'

import { ConfirmDialog } from '@/components/confirm'
import { Button } from '@/components/ui/button'

import { FormDialog } from '..'
import ExampleForm from './ExampleForm.vue'

const open = ref(true)
</script>

<template>
  <Button variant="outline" @click="open = true">Open form dialog</Button>
  <FormDialog :open @close="open = false">
    <template #title>Propose a variant</template>
    <ExampleForm @saved="open = false" />
  </FormDialog>
  <ConfirmDialog />
</template>
