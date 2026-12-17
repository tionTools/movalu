import { computed, ref } from 'vue'

/** Every dialog in the app, so the whole set is visible in one place. */
export type DialogKey = 'login' | 'settings'

const active = ref<DialogKey | null>(null)

/** One `Dialog` open at a time: `open()` refuses while another is open. Alert dialogs stay outside. */
export function useDialog(key: DialogKey) {
  function open() {
    if (active.value !== null && active.value !== key) return false
    active.value = key
    return true
  }

  function close() {
    if (active.value === key) active.value = null
  }

  const isOpen = computed({
    get: () => active.value === key,
    set: (next: boolean) => (next ? open() : close()),
  })

  return { isOpen, open, close }
}
