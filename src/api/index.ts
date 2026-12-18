import type { XiorInstance } from 'xior'

import { CONTRACTS_VERSION, CONTRACTS_VERSION_HEADER } from '@movalution/contracts'
import xior, { isXiorError } from 'xior'
import { toast } from 'vue-sonner'

import { errorText, hasErrorCode, toApiError } from './errors'

const config = {
  baseURL: import.meta.env.VITE_WS_URL,
  credentials: 'include' as const,
  headers: { [CONTRACTS_VERSION_HEADER]: CONTRACTS_VERSION },
}

/** Requests that work for guests too (`me`, `login`, `logout`): `UNAUTHORIZED` here is an answer, not a lost session. */
export const api = xior.create(config)

/** Requests that need a login: `UNAUTHORIZED` means the session is gone. */
export const authApi = xior.create(config)

for (const client of [api, authApi]) {
  watchServerError(client)
  watchContractsMismatch(client)
}

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (hasErrorCode(error, 'UNAUTHORIZED')) {
      const { useAuthStore } = await import('@/stores/auth')
      useAuthStore().sessionExpired()
    }
    return Promise.reject(error)
  },
)

/** A 5xx shows one toast however many requests fail at once; no answer at all shows as offline. */
function watchServerError(client: XiorInstance) {
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (isXiorError(error) && (error.response?.status ?? 0) >= 500) {
        toast.error(errorText(toApiError(error) ?? { code: 'INTERNAL' }), { id: 'server-error' })
      }
      return Promise.reject(error)
    },
  )
}

function watchContractsMismatch(client: XiorInstance) {
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (hasErrorCode(error, 'CONTRACTS_MISMATCH')) {
        const { useContractsStore } = await import('@/stores/contracts')
        useContractsStore().reportMismatch()
      }
      return Promise.reject(error)
    },
  )
}
