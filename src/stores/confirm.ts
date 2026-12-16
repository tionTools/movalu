import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { AlertDialogStatus } from '@/components/ui/alert-dialog'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText: string
  cancelText: string
  /** Style the confirm action as destructive (red). */
  destructive?: boolean
  /** The header icon; defaults to `warning-2` when destructive, `warning` otherwise. */
  status?: AlertDialogStatus
}

const DEFAULTS: ConfirmOptions = {
  title: 'Are you sure?',
  description: undefined,
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  destructive: false,
}

/**
 * Promise-based global confirmation dialog.
 *
 * A single `<ConfirmDialog>` is mounted at the app root and bound to this store,
 * so any code — including a router guard, outside component setup — can `await
 * confirm(...)` and branch on the boolean result. Used by the unsaved-changes
 * guards (form dialogs + route navigation).
 */
export const useConfirmStore = defineStore('confirm', () => {
  const isOpen = ref(false)
  const options = ref<ConfirmOptions>({ ...DEFAULTS })

  let resolver: ((value: boolean) => void) | null = null

  function confirm(opts?: Partial<ConfirmOptions>): Promise<boolean> {
    // Resolve any still-open prompt as cancelled before replacing it.
    resolver?.(false)
    options.value = { ...DEFAULTS, ...opts }
    isOpen.value = true
    return new Promise<boolean>((settle) => {
      resolver = settle
    })
  }

  function resolve(result: boolean) {
    isOpen.value = false
    resolver?.(result)
    resolver = null
  }

  return { isOpen, options, confirm, resolve }
})
