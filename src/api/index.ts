import type { XiorInstance } from 'xior'

import {
  CONTRACTS_VERSION,
  CONTRACTS_VERSION_HEADER,
  contractsMismatchSchema,
} from '@movalution/contracts'
import xior, { isXiorError } from 'xior'

const config = {
  baseURL: import.meta.env.VITE_WS_URL,
  credentials: 'include' as const,
  headers: { [CONTRACTS_VERSION_HEADER]: CONTRACTS_VERSION },
}

/** Requests that work for guests too (`me`, `login`, `logout`): a 401 here is an answer, not a lost session. */
export const api = xior.create(config)

/** Requests that need a login: a 401 means the session is gone. */
export const authApi = xior.create(config)

for (const client of [api, authApi]) watchContractsMismatch(client)

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (isUnauthorized(error)) {
      const { useAuthStore } = await import('@/stores/auth')
      useAuthStore().sessionExpired()
    }
    return Promise.reject(error)
  },
)

function watchContractsMismatch(client: XiorInstance) {
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (
        isXiorError(error) &&
        error.response?.status === 409 &&
        contractsMismatchSchema.safeParse(error.response.data).success
      ) {
        const { useContractsStore } = await import('@/stores/contracts')
        useContractsStore().reportMismatch()
      }
      return Promise.reject(error)
    },
  )
}

export function isUnauthorized(error: unknown) {
  return isXiorError(error) && error.response?.status === 401
}
