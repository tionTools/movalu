import xior, { isXiorError } from 'xior'

const baseURL = import.meta.env.VITE_WS_URL

/** Requests that work for guests too (`me`, `login`, `logout`): a 401 here is an answer, not a lost session. */
export const api = xior.create({
  baseURL,
  credentials: 'include',
})

/** Requests that need a login: a 401 means the session is gone. */
export const authApi = xior.create({
  baseURL,
  credentials: 'include',
})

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

export function isUnauthorized(error: unknown) {
  return isXiorError(error) && error.response?.status === 401
}
