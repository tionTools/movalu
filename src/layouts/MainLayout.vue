<script setup lang="ts">
import Footer from '@/components/Footer.vue'
import { AppHeader } from '@/components/app-header'
import ThemeToggle from '@/components/theme/ThemeToggle.vue'
import AccountMenu from '@/components/account/AccountMenu.vue'
import LoginDialog from '@/components/dialogs/LoginDialog.vue'
import SettingsDialog from '@/components/dialogs/SettingsDialog.vue'
import { useDialog } from '@/composables/useDialog'
import { useSocketWhileVisible } from '@/composables/useSocketWhileVisible'
import ConnectionStatus from '@/components/connection/ConnectionStatus.vue'
import MouseToggle from '@/components/mouse/MouseToggle.vue'
import OnlineCount from '@/components/presence/OnlineCount.vue'
import { onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useMouseStore } from '@/stores/mouse'
import { useSocketStore } from '@/stores/socket'
import MouseObserve from '@/components/mouse/MouseObserve.vue'

const menu = ['Alphabet', 'Manifesto', 'Stats']
const socketStore = useSocketStore()
const authStore = useAuthStore()
const mouseStore = useMouseStore()
const { open: openLogin } = useDialog('login')
const { open: openSettings } = useDialog('settings')

// In setup, not onMounted: child onMounted hooks run before the parent's, so in a
// visible tab the socket must exist before children mount and attach listeners.
useSocketWhileVisible()
authStore.fetchMe()

onUnmounted(() => {
  socketStore.disconnect()
})
</script>

<template>
  <MouseObserve class="min-h-screen flex flex-col main-bg">
    <AppHeader>
      <template #top-bar>
        <ConnectionStatus />
        <OnlineCount :pulse="mouseStore.sending" />
        <MouseToggle />
        <ThemeToggle />
      </template>
      <template #menu>
        <a v-for="item in menu" :key="item" href="#" class="text-sm hover:underline">{{ item }}</a>
      </template>
      <template #actions>
        <AccountMenu @login="openLogin" @settings="openSettings" />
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
