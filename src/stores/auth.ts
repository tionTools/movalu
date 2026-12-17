import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '@/api'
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
  const authorized = ref<boolean | null>(null)
  const name = ref<string>()
  const avatar = ref<string>()

  async function fetchMe() {
    try {
      const res = await api.get('me')
      const me = meResponseSchema.parse(res.data)
      authorized.value = me.authorized
      name.value = me.authorized ? me.name : undefined
      avatar.value = me.authorized ? me.avatar : undefined
    } catch (e) {
      error.value = resolveError(e)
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

  function reset() {
    error.value = null
  }

  async function logout() {
    pending.value = true
    error.value = null

    try {
      await api.post('logout')
      reset()
      authorized.value = false
      name.value = undefined
      avatar.value = undefined
      // The GIS script loads only once the login dialog has opened.
      if (typeof google !== 'undefined') google.accounts.id.disableAutoSelect()
      useSocketStore().reconnect()
    } catch (e) {
      error.value = resolveError(e)
    } finally {
      pending.value = false
    }
  }

  return { error, pending, authorized, name, avatar, fetchMe, login, reset, logout }
})

function resolveError(e: unknown) {
  const body = (e as { response?: { data?: unknown } }).response?.data
  const validation = validationErrorSchema.safeParse(body)
  if (validation.success) {
    return validation.data.message
  }
  return e instanceof Error ? e.message : 'Request failed'
}
