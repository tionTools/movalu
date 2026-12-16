import type { MaybeRefOrGetter } from 'vue'

import { createEventHook, createInjectionState } from '@vueuse/core'
import { onScopeDispose, ref, toRef, watch } from 'vue'

/**
 * Shared state bridging a `FormDialog` and the form rendered in its slot.
 *
 * `FormDialog` calls `useProvideFormDialog()`; the slotted form consumes it via
 * `useFormDialog()`. Provide/inject follows the component-instance tree, and a
 * slotted child's instance parent is the component that renders the `<slot/>`
 * (here `FormDialog`) — not the component that defines the slot content (the
 * wrapper) — so `FormDialog` can provide directly to the form. The wrapper is
 * pure passthrough; it doesn't touch this state.
 *
 * The form passes its dirty and busy sources to `useFormDialog(sourceIsDirty,
 * sourceIsBusy)` (which wires the reporting watchers) and asks to close (Cancel)
 * with `requestClose()`; `FormDialog` reacts via `onCloseRequested` (confirming
 * when dirty) and reads `isDirty` / `isBusy` to guard dismissal and navigation.
 */
const [useProvideFormDialog, useFormDialogState] = createInjectionState(() => {
  const isDirty = ref(false)
  const isBusy = ref(false)
  const closeRequested = createEventHook<[]>()

  function setDirty(value: boolean) {
    isDirty.value = value
  }

  function setBusy(value: boolean) {
    isBusy.value = value
  }

  function requestClose() {
    void closeRequested.trigger()
  }

  return { isDirty, setDirty, isBusy, setBusy, requestClose, onCloseRequested: closeRequested.on }
})

export { useProvideFormDialog }

/** `sourceIsBusy`: while true the dialog cannot be dismissed, since closing mid-save drops the mutation's hooks. */
export function useFormDialog(
  sourceIsDirty: MaybeRefOrGetter<boolean>,
  sourceIsBusy: MaybeRefOrGetter<boolean>,
) {
  const state = useFormDialogState()
  if (state == null) throw new Error('useFormDialog requires a FormDialog ancestor')

  // Report the form's dirty state up so the dialog can guard close / navigation.
  const isDirty = toRef(sourceIsDirty)
  watch(isDirty, state.setDirty, { immediate: true })
  // The watcher's last flush is skipped when the form unmounts in the same tick it turns clean.
  onScopeDispose(() => state.setDirty(false))
  watch(toRef(sourceIsBusy), state.setBusy, { immediate: true })
  onScopeDispose(() => state.setBusy(false))

  return state
}
