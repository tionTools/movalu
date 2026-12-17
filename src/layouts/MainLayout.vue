<script setup lang="ts">
import Footer from '@/components/Footer.vue'
import { AppHeader } from '@/components/app-header'
import ThemeToggle from '@/components/theme/ThemeToggle.vue'
import { AccountMenu } from '@/components/ui/account-menu'
import LoginDialog from '@/components/dialogs/LoginDialog.vue'
import SettingsDialog from '@/components/dialogs/SettingsDialog.vue'
import { useDialog } from '@/composables/useDialog'
import { OnlineUsers } from '@/components/ui/online-users'
import { onUnmounted } from 'vue'
// import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useMouseStore } from '@/stores/mouse'
import { usePresenceStore } from '@/stores/presence'
import { useSocketStore } from '@/stores/socket'
import MouseObserve from '@/components/mouse/MouseObserve.vue'

// const route = useRoute()
const menu = ['Alphabet', 'Manifesto', 'Stats']
const socketStore = useSocketStore()
const presenceStore = usePresenceStore()
const mouseStore = useMouseStore()
const authStore = useAuthStore()
const { open: openLogin } = useDialog('login')
const { open: openSettings } = useDialog('settings')

function setWatching(next: boolean) {
  if (next) mouseStore.subscribe()
  else mouseStore.unsubscribe()
}

// connect() in setup, not onMounted: child onMounted hooks run before the
// parent's, so the socket must exist before children mount and attach listeners.
socketStore.connect()
authStore.fetchMe()

onUnmounted(() => {
  socketStore.disconnect()
})
</script>

<template>
  <MouseObserve class="min-h-screen flex flex-col main-bg">
    <AppHeader>
      <template #top-bar>
        <OnlineUsers
          v-if="socketStore.connected && presenceStore.online !== null"
          :online="presenceStore.online"
          :cursors="mouseStore.cursors"
          :watching="mouseStore.watching"
          @update:watching="setWatching"
        />
      </template>
      <template #menu>
        <a v-for="item in menu" :key="item" href="#" class="text-sm hover:underline">{{ item }}</a>
      </template>
      <template #actions>
        <ThemeToggle />
        <AccountMenu
          :authorized="authStore.authorized"
          :pending="authStore.pending"
          :user-name="authStore.name"
          :user-avatar="authStore.avatar"
          @login="openLogin"
          @settings="openSettings"
          @logout="authStore.logout()"
        />
      </template>
    </AppHeader>

    <main class="relative isolate flex-1">
      <RouterView />
    </main>

    <Footer />

    <LoginDialog @login="authStore.login" />
    <SettingsDialog />
  </MouseObserve>
</template>

<style scoped>
.main-bg {
  background-image:
    linear-gradient(rgba(237, 237, 237, 0.5) 1px, transparent 1px),
    linear-gradient(to right, rgba(237, 237, 237, 0.5) 1px, transparent 1px);
  background-size: 75px 75px;
}
</style>
