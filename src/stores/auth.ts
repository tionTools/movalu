import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api, isUnauthorized } from '@/api'
import { useSocketStore } from '@/stores/socket'
import {
  loginResponseSchema,
  meResponseSchema,
  validationErrorSchema,
  type AuthProvider,
  type LoginInput,
} from '@movalution/contracts'

export const useAuthStore = defineStore('auth', () => {
  const error = ref<string | null>(null)
  const pending = ref(false)
  const checking = ref(true)
  const authorized = ref(false)
  const name = ref<string>()
  const avatar = ref<string>()

  async function fetchMe() {
    try {
      const res = await api.get('me')
      const me = meResponseSchema.parse(res.data)
      authorized.value = true
      name.value = me.name
      avatar.value = me.avatar
    } catch (e) {
      clearAccount()
      if (!isUnauthorized(e)) error.value = resolveError(e)
    } finally {
      checking.value = false
    }
  }

  async function login(provider: AuthProvider, token: LoginInput['token']) {
    pending.value = true
    error.value = null

    try {
      const body: LoginInput = { provider, token }
      const res = await api.post('login', body)
      const data = loginResponseSchema.parse(res.data)

      if (data.status === 'ok') {
        await fetchMe()
        useSocketStore().reconnect()
      } else {
        error.value = 'Authorization failed'
      }
    } catch (e) {
      error.value = resolveError(e)
    } finally {
      pending.value = false
    }
  }

  function clearAccount() {
    authorized.value = false
    name.value = undefined
    avatar.value = undefined
  }

  /** The server rejected the session on a request that needs a login. */
  function sessionExpired() {
    clearAccount()
    useSocketStore().reconnect()
  }

  function reset() {
    error.value = null
  }

  async function logout() {
    pending.value = true
    error.value = null

    try {
      await api.post('logout')
      reset()
      clearAccount()
      // The GIS script loads only once the login dialog has opened.
      if (typeof google !== 'undefined') google.accounts.id.disableAutoSelect()
      useSocketStore().reconnect()
    } catch (e) {
      error.value = resolveError(e)
      throw e
    } finally {
      pending.value = false
    }
  }

  return {
    error,
    pending,
    checking,
    authorized,
    name,
    avatar,
    fetchMe,
    login,
    reset,
    logout,
    sessionExpired,
  }
})

function resolveError(e: unknown) {
  const body = (e as { response?: { data?: unknown } }).response?.data
  const validation = validationErrorSchema.safeParse(body)
  if (validation.success) {
    return validation.data.message
  }
  return e instanceof Error ? e.message : 'Request failed'
}
