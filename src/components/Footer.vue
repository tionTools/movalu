<script setup lang="ts">
import { CONTRACTS_VERSION } from '@movalution/contracts'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border py-8 text-sm text-muted-foreground">
    <div class="container flex flex-col gap-6">
      <div class="flex max-w-2xl flex-col gap-2">
        <p>
          <strong class="font-medium text-foreground">Movalution</strong> is an open-source,
          community-driven project exploring a Latin alphabet for Ukrainian. Visitors vote for a
          Latin variant of every letter or propose their own; the community decides.
        </p>
        <p>
          Signing in with Google is optional and only needed to vote. We use your name, profile
          picture and email address only to tell your votes apart. The full email address is never
          stored, only a masked form (like vi***k@g***.com). We don't sell or share your data.
        </p>
      </div>

      <nav aria-label="Legal" class="flex flex-wrap gap-x-4 gap-y-1">
        <RouterLink :to="{ name: 'privacy' }" class="hover:text-foreground hover:underline">
          Privacy Policy
        </RouterLink>
        <RouterLink :to="{ name: 'terms' }" class="hover:text-foreground hover:underline">
          Terms of Service
        </RouterLink>
        <a
          href="https://github.com/tionTools/movalu"
          class="hover:text-foreground hover:underline"
          rel="noopener"
          target="_blank"
        >
          Source code
        </a>
      </nav>

      <p class="flex flex-wrap gap-x-3">
        <span>© {{ year }} Movalution</span>
        <span>Contracts v{{ CONTRACTS_VERSION }}</span>
      </p>
    </div>
  </footer>
</template>
