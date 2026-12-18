import { defineStore } from 'pinia'
import { ref } from 'vue'
import { toast } from 'vue-sonner'

import type { AlertDialogStatus } from '@/components/ui/alert-dialog'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText: string
  /** `false` for an alert that can't be dismissed: only the confirm action closes it. */
  cancelText: string | false
  /** Style the confirm action as destructive (red). */
  destructive?: boolean
  /** The header icon; defaults to `warning-2` when destructive, `warning` otherwise. */
  status?: AlertDialogStatus
  /**
   * Runs on confirm while the dialog shows a spinner. If it throws, the dialog stays open with
   * `errorText`; otherwise it closes and `confirm()` resolves `true`.
   */
  action?: () => unknown
  errorText?: string
}

const DEFAULTS: ConfirmOptions = {
  title: 'Are you sure?',
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  errorText: 'Something went wrong. Try again.',
}

const TOAST_BY_STATUS = {
  success: toast.success,
  info: toast.info,
  warning: toast.warning,
  'warning-2': toast.warning,
  failed: toast.error,
} satisfies Record<AlertDialogStatus, typeof toast.info>

/**
 * The app's one alert dialog (`ConfirmDialog`, mounted in `App.vue`). Any code — a router guard
 * too — can `await confirm(...)`. Only one is open at a time: a call while one is open becomes a
 * toast with the same text and action.
 */
export const useConfirmStore = defineStore('confirm', () => {
  const isOpen = ref(false)
  const pending = ref(false)
  const error = ref<string | null>(null)
  const options = ref<ConfirmOptions>({ ...DEFAULTS })

  let resolver: ((value: boolean) => void) | null = null

  function confirm(opts?: Partial<ConfirmOptions>): Promise<boolean> {
    const next = { ...DEFAULTS, ...opts }
    if (isOpen.value) return asToast(next)

    options.value = next
    error.value = null
    pending.value = false
    isOpen.value = true
    return new Promise<boolean>((settle) => {
      resolver = settle
    })
  }

  async function accept() {
    const { action, errorText } = options.value
    if (!action) return resolve(true)
    pending.value = true
    error.value = null
    try {
      await action()
      resolve(true)
    } catch {
      error.value = errorText ?? DEFAULTS.errorText!
    } finally {
      pending.value = false
    }
  }

  /** Cancel, Escape or click outside; ignored while the action runs or when it can't be dismissed. */
  function dismiss() {
    if (pending.value || !options.value.cancelText) return
    resolve(false)
  }

  function resolve(result: boolean) {
    isOpen.value = false
    resolver?.(result)
    resolver = null
  }

  return { isOpen, pending, error, options, confirm, accept, dismiss }
})

function asToast(opts: ConfirmOptions): Promise<boolean> {
  const show = TOAST_BY_STATUS[opts.status ?? (opts.destructive ? 'warning-2' : 'warning')]
  const dismissible = Boolean(opts.cancelText)
  return new Promise<boolean>((settle) => {
    show(opts.title, {
      description: opts.description,
      action: {
        label: opts.confirmText,
        onClick: async () => {
          try {
            await opts.action?.()
            settle(true)
          } catch {
            toast.error(opts.errorText ?? DEFAULTS.errorText!)
            settle(false)
          }
        },
      },
      ...(dismissible
        ? { onDismiss: () => settle(false), onAutoClose: () => settle(false) }
        : // No countdown bar either: nothing runs out.
          { duration: Infinity, dismissible: false, class: 'bg-none! animate-none!' }),
    })
  })
}
