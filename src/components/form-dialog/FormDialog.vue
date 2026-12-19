<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { useEventListener } from '@vueuse/core'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useConfirmStore } from '@/stores/confirm'

import { useProvideFormDialog } from './useFormDialog'

// Standardized wrapper for every form dialog. Provides consistent unsaved-changes
// behavior: while the form is dirty, click-outside is a no-op and closing via the
// X / Escape / the form's Cancel button asks for confirmation first. While the form
// is saving nothing dismisses it: the X is disabled, since closing mid-request drops
// the request's handlers.
//
// FormDialog provides the shared state; the form in its slot reports dirty state
// and Cancel close-requests back through it via `useFormDialog()`.
//
// Form dialogs carry no description; the explicit `aria-describedby: undefined`
// on the content is reka's documented opt-out of its missing-Description warning.
const { open, contentClass } = defineProps<{
  open: boolean
  contentClass?: HTMLAttributes['class']
}>()

const emit = defineEmits<{
  close: []
}>()

const { isDirty, isBusy, onCloseRequested } = useProvideFormDialog()
const confirmStore = useConfirmStore()

async function attemptClose() {
  if (isBusy.value) return
  if (isDirty.value) {
    const confirmed = await confirmStore.confirm({
      title: 'Discard unsaved changes?',
      description: 'Your changes have not been saved and will be lost.',
      confirmText: 'Discard',
      cancelText: 'Keep editing',
      status: 'info',
    })
    if (!confirmed) return
  }
  emit('close')
}

// Cancel button inside the form triggers this through the shared state.
onCloseRequested(attemptClose)

// Reloading or leaving the site while dirty: the browser asks with its own dialog, whose text
// can't be changed.
useEventListener(window, 'beforeunload', (event) => {
  if (open && isDirty.value) event.preventDefault()
})
</script>

<template>
  <Dialog :open @update:open="!$event && attemptClose()">
    <DialogContent
      :aria-describedby="undefined"
      :class="contentClass"
      @interactOutside="(isDirty || isBusy) && $event.preventDefault()"
    >
      <DialogHeader :closeDisabled="isBusy">
        <DialogTitle class="flex flex-wrap items-center gap-1.5">
          <slot name="title" />
        </DialogTitle>
      </DialogHeader>

      <slot />
    </DialogContent>
  </Dialog>
</template>
