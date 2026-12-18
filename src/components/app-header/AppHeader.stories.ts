import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ThemeToggle from '@/components/theme/ThemeToggle.vue'
import { Button } from '@/components/ui/button'

import { AppHeader } from '.'

const meta = {
  title: 'Layout/AppHeader',
  component: AppHeader,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppHeader>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The site header, built up step by step; the old `Header.vue` stays in the app until it's done.
 * Three blocks: the logo, the menu (`#menu`) centred, the actions (`#actions`) on the right.
 * The menu items and the Log in button are placeholders. The lines below make the page scroll.
 * Scroll down: the top bar (theme toggle) slides away and the header stays pinned; scroll up: it returns.
 */
export const Default: Story = {
  render: (args) => ({
    components: { AppHeader, Button, ThemeToggle },
    setup: () => ({ args, lines: 100, menu: ['Alphabet', 'Manifesto', 'Stats'] }),
    template: `
      <AppHeader v-bind="args">
        <template #menu>
          <a v-for="item in menu" :key="item" href="#" class="text-sm hover:underline">{{ item }}</a>
        </template>
        <template #top-bar>
          <ThemeToggle />
        </template>
        <template #actions>
          <Button size="sm">Log in</Button>
        </template>
      </AppHeader>
      <div class="container py-4 text-sm text-muted-foreground">
        <p v-for="line in lines" :key="line">Line {{ line }}</p>
      </div>
    `,
  }),
}
