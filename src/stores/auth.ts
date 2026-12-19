import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '@/api'
import { errorText, hasErrorCode, toApiError } from '@/api/errors'
import { useSocketStore } from '@/stores/socket'
import {
  loginResponseSchema,
  meResponseSchema,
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
  const colorKey = ref<string>()

  async function fetchMe() {
    try {
      const res = await api.get('me')
      const me = meResponseSchema.parse(res.data)
      authorized.value = true
      name.value = me.name
      avatar.value = me.avatar
      colorKey.value = me.colorKey
    } catch (e) {
      clearAccount()
      if (!hasErrorCode(e, 'UNAUTHORIZED')) error.value = errorText(toApiError(e))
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
      loginResponseSchema.parse(res.data)
      await fetchMe()
      useSocketStore().reconnect()
    } catch (e) {
      error.value = errorText(toApiError(e))
    } finally {
      pending.value = false
    }
  }

  function clearAccount() {
    authorized.value = false
    name.value = undefined
    avatar.value = undefined
    colorKey.value = undefined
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
      error.value = errorText(toApiError(e))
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
    colorKey,
    fetchMe,
    login,
    reset,
    logout,
    sessionExpired,
  }
})
