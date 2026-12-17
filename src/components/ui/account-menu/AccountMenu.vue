<script setup lang="ts">
import type { KeyUser } from '@movalution/contracts'
import type { HTMLAttributes } from 'vue'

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
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
  authorized: boolean | null
  userId?: KeyUser
  userName?: string
  userAvatar?: string
  pending?: boolean
}>()

const emit = defineEmits<{
  login: []
  settings: []
  logout: []
}>()
</script>

<template>
  <div
    v-if="props.authorized !== null"
    :class="cn('flex items-center', props.class)"
    data-slot="account-menu"
  >
    <Button v-if="!props.authorized" size="sm" @click="emit('login')">Log in</Button>

    <DropdownMenu v-else>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="sm" icon aria-label="Account">
          <Avatar :id="props.userId" :src="props.userAvatar" class="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" :side-offset="8">
        <DropdownMenuLabel v-if="props.userName">{{ props.userName }}</DropdownMenuLabel>
        <DropdownMenuSeparator v-if="props.userName" />
        <DropdownMenuItem @select="emit('settings')">
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem :disabled="props.pending" @select="emit('logout')">
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
