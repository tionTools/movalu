import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api, authApi } from '@/api'
import { errorText, hasErrorCode, toApiError } from '@/api/errors'
import { useDialog } from '@/composables/useDialog'
import { i18n } from '@/i18n'
import { useConfirmStore } from '@/stores/confirm'
import { useSocketStore } from '@/stores/socket'
import {
  loginResponseSchema,
  meResponseSchema,
  type AuthProvider,
  type LoginInput,
  type MeResponse,
  type UpdateProfileInput,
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
      setAccount(meResponseSchema.parse(res.data))
    } catch (e) {
      if (hasErrorCode(e, 'UNAUTHORIZED')) clearAccount()
      else error.value = errorText(toApiError(e))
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

  function setAccount(me: MeResponse) {
    authorized.value = true
    name.value = me.name
    avatar.value = me.avatar
    colorKey.value = me.colorKey
  }

  /** Rethrows, so the form can show the server's field errors. */
  async function updateProfile(input: UpdateProfileInput) {
    const res = await authApi.patch('me', input)
    setAccount(meResponseSchema.parse(res.data))
  }

  function clearAccount() {
    authorized.value = false
    name.value = undefined
    avatar.value = undefined
    colorKey.value = undefined
  }

  /** The server rejected the session on a request that needs a login. */
  function sessionExpired() {
    if (!authorized.value) return
    clearAccount()
    useSocketStore().reconnect()
    const { t } = i18n.global
    void useConfirmStore().confirm({
      title: t('session.expired.title'),
      description: t('session.expired.description'),
      confirmText: t('session.expired.login'),
      cancelText: t('session.expired.later'),
      status: 'info',
      action: () => useDialog('login').open(),
    })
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
    updateProfile,
    sessionExpired,
  }
})
