import type { KeyUser } from '@movalution/contracts'
import type { MaybeRefOrGetter } from 'vue'

import { computed, toValue } from 'vue'

import type { AvatarColor } from '.'

const COLORS: AvatarColor[] = [
  'brown',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'pink',
  'red',
]

// The only place a visitor's colour comes from: their avatar and their cursor must match.
export function avatarColor(id: KeyUser): AvatarColor {
  let hash = 0
  for (const char of id) {
    hash = (Math.imul(hash, 31) + (char.codePointAt(0) ?? 0)) >>> 0
  }
  return COLORS[hash % COLORS.length]!
}

export function useAvatarColor(id: MaybeRefOrGetter<KeyUser | undefined>) {
  return computed(() => {
    const value = toValue(id)
    return value ? avatarColor(value) : undefined
  })
}

/** Reorders items so no two neighbours share an avatar colour where possible; colours never change. */
export function spreadByAvatarColor<T>(items: T[], idOf: (item: T) => string): T[] {
  const queues = new Map<AvatarColor, T[]>()
  for (const item of items) {
    const color = avatarColor(idOf(item))
    queues.set(color, [...(queues.get(color) ?? []), item])
  }
  const result: T[] = []
  let last: AvatarColor | undefined
  while (result.length < items.length) {
    const [color, queue] =
      [...queues.entries()]
        .filter(([c, q]) => q.length > 0 && c !== last)
        .sort(([, a], [, b]) => b.length - a.length)[0] ??
      [...queues.entries()].find(([, q]) => q.length > 0)!
    result.push(queue.shift()!)
    last = color
  }
  return result
}
