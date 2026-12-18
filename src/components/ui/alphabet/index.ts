export { default as AlphabetGrid } from './AlphabetGrid.vue'
export { default as AlphabetLetter } from './AlphabetLetter.vue'

export interface AlphabetVariant {
  id: string
  /** abetka `target` in the case the caller picks. */
  target: string
  votes?: number
}

// abetka variant ids match `^[a-z0-9]`, so a leading `-` never collides with one.
export const REMOVAL_VOTE = '-removal'
