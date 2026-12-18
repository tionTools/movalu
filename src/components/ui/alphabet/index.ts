export { default as AlphabetGrid } from './AlphabetGrid.vue'

/** The 33 letters, always all of them (removed ones too); `AlphabetGrid` is built around them. */
export const UKRAINIAN_LETTERS = [...'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ']

/** Not a letter, but it needs a Latin form too: the 34th cell (U+02BC). */
export const APOSTROPHE = 'ʼ'
export { default as AlphabetLetter } from './AlphabetLetter.vue'

export interface AlphabetVariant {
  id: string
  /** abetka `target` in the case the caller picks. */
  target: string
  votes?: number
}

// abetka variant ids match `^[a-z0-9]`, so a leading `-` never collides with one.
export const REMOVAL_VOTE = '-removal'
