import { createI18n } from 'vue-i18n'

import en from './locales/en.json'
import uk from './locales/uk.json'

/** Locale ids as they appear in the URL; `uk` has no prefix. */
export const LOCALES = ['uk', 'en', 'uk-latn'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'uk'

/** The `<html lang>` tag (BCP 47) for each locale. */
export const LOCALE_TAGS: Record<Locale, string> = {
  uk: 'uk',
  en: 'en',
  'uk-latn': 'uk-Latn',
}

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale)
}

export const i18n = createI18n({
  legacy: false,
  locale: DEFAULT_LOCALE,
  // uk-latn is Ukrainian written in the community's alphabet, never hand-translated; until the
  // converter exists it shows the Cyrillic text.
  fallbackLocale: { 'uk-latn': ['uk'], default: [DEFAULT_LOCALE] },
  messages: { uk, en, 'uk-latn': {} },
})

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  document.documentElement.lang = LOCALE_TAGS[locale]
}
