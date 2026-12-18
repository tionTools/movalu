import type { MaybeRefOrGetter } from 'vue'

import { computed, toValue } from 'vue'

/** The first letters of the first and the last word, upper-cased; empty for no name. */
export function useAvatarInitials(name: MaybeRefOrGetter<string | undefined>) {
  return computed(() => {
    const words = (toValue(name) ?? '').trim().split(/\s+/).filter(Boolean)
    const first = words.at(0)
    const last = words.length > 1 ? words.at(-1) : undefined
    return [first, last]
      .map((word) => Array.from(word ?? '')[0] ?? '')
      .join('')
      .toLocaleUpperCase()
  })
}
