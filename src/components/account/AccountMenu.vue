<script setup lang="ts">
import { LogOut, Settings } from '@lucide/vue'

import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuthStore } from '@/stores/auth'
import { useConfirmStore } from '@/stores/confirm'

const emit = defineEmits<{
  login: []
  settings: []
}>()

const authStore = useAuthStore()
const confirmStore = useConfirmStore()

function confirmLogout() {
  void confirmStore.confirm({
    title: 'Log out?',
    description: 'You can log in again at any time.',
    confirmText: 'Log out',
    errorText: 'Could not log out. Try again.',
    action: () => authStore.logout(),
  })
}
</script>

<template>
  <div class="flex items-center" data-slot="account-menu">
    <Skeleton v-if="authStore.checking" class="size-9 rounded-full" />
    <Button v-else-if="!authStore.authorized" size="sm" @click="emit('login')">Log in</Button>

    <DropdownMenu v-else>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="lg" icon class="rounded-full" aria-label="Account">
          <Avatar
            size="xl"
            :id="authStore.colorKey"
            :src="authStore.avatar"
            :name="authStore.name"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" :side-offset="8" class="max-w-64">
        <DropdownMenuLabel v-if="authStore.name" class="truncate">{{
          authStore.name
        }}</DropdownMenuLabel>
        <DropdownMenuSeparator v-if="authStore.name" />
        <DropdownMenuItem @select="emit('settings')">
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem :disabled="authStore.pending" @select="confirmLogout">
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
