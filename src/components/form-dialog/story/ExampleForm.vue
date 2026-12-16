<script setup lang="ts">
import { computed, ref } from 'vue'

import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'

import { useFormDialog } from '..'

const emit = defineEmits<{ saved: [] }>()

const INITIAL = 'Yi'
const target = ref(INITIAL)
const saving = ref(false)

const { requestClose } = useFormDialog(
  computed(() => target.value !== INITIAL),
  saving,
)

function save() {
  saving.value = true
  setTimeout(() => {
    saving.value = false
    emit('saved')
  }, 800)
}
</script>

<template>
  <form class="flex flex-col" @submit.prevent="save">
    <label class="flex flex-col gap-1 px-6 py-2 text-sm">
      Latin variant for Ї
      <input
        v-model="target"
        class="h-8 rounded-lg px-2 ring-1 ring-input ring-inset outline-none focus-visible:ring-ring"
      />
    </label>
    <DialogFooter>
      <Button variant="outline" :disabled="saving" @click="requestClose()">Cancel</Button>
      <Button type="submit" :loading="saving">Save</Button>
    </DialogFooter>
  </form>
</template>
