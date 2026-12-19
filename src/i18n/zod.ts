import { z } from 'zod'

import { i18n } from '.'

/** Zod's English text stays for any issue not translated here. */
z.config({
  customError: (issue) => {
    const { t } = i18n.global
    if (issue.code === 'too_small' && issue.origin === 'string') {
      return Number(issue.minimum) <= 1
        ? t('validation.required')
        : t('validation.tooShort', { minimum: String(issue.minimum) })
    }
    if (issue.code === 'too_big' && issue.origin === 'string') {
      return t('validation.tooLong', { maximum: String(issue.maximum) })
    }
    return undefined
  },
})
