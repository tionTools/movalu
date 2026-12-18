import { apiErrorSchema, type ApiError, type ErrorCode } from '@movalution/contracts'
import { isXiorError } from 'xior'

import { i18n } from '@/i18n'

/** The server's `ApiError` behind a failed request, or `null` when it never answered with one. */
export function toApiError(error: unknown): ApiError | null {
  if (!isXiorError(error)) return null
  const parsed = apiErrorSchema.safeParse(error.response?.data)
  return parsed.success ? parsed.data : null
}

export function hasErrorCode(error: unknown, code: ErrorCode) {
  return toApiError(error)?.code === code
}

/** What to tell the visitor: the code's text, or `NETWORK` when the server gave no `ApiError`. */
export function errorText(error: ApiError | null) {
  return i18n.global.t(`errors.${error?.code ?? 'NETWORK'}`)
}
