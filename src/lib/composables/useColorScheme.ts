import { computed } from 'vue'
import { createSharedComposable, useColorMode } from '@vueuse/core'

export type ColorScheme = 'light' | 'dark'

export const useColorScheme = createSharedComposable(() => {
  // The inline script in index.html reads the same storage key before first paint.
  const mode = useColorMode({
    selector: 'meta[name="color-scheme"]',
    attribute: 'content',
    storageKey: 'color-scheme',
    disableTransition: false,
  })

  // Two-state toggle: switch to the opposite of what is shown; landing back on the system
  // scheme returns to `auto` instead of pinning it.
  function toggle() {
    const target: ColorScheme = mode.state.value === 'dark' ? 'light' : 'dark'
    mode.store.value = target === mode.system.value ? 'auto' : target
  }

  function set(value: ColorScheme | 'system') {
    mode.store.value = value === 'system' ? 'auto' : value
  }

  return {
    scheme: mode.state,
    preference: computed(() => (mode.store.value === 'auto' ? 'system' : mode.store.value)),
    toggle,
    set,
  }
})
