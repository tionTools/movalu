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

const emit = defineEmits<{
  login: []
  settings: []
  logout: []
}>()

const authStore = useAuthStore()
</script>

<template>
  <div class="flex items-center" data-slot="account-menu">
    <Skeleton v-if="authStore.checking" class="size-7 rounded-lg" />
    <Button v-else-if="!authStore.authorized" size="sm" @click="emit('login')">Log in</Button>

    <DropdownMenu v-else>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="sm" icon aria-label="Account">
          <Avatar :src="authStore.avatar" class="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" :side-offset="8">
        <DropdownMenuLabel v-if="authStore.name">{{ authStore.name }}</DropdownMenuLabel>
        <DropdownMenuSeparator v-if="authStore.name" />
        <DropdownMenuItem @select="emit('settings')">
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem :disabled="authStore.pending" @select="emit('logout')">
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
