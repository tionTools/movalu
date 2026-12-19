import type { Meta, StoryObj } from '@storybook/vue3-vite'

import MouseToggleExample from './story/MouseToggleExample.vue'

const meta = {
  title: 'Features/MouseToggle',
  component: MouseToggleExample,
  argTypes: {
    cursors: { control: { type: 'number', min: 0 } },
    watching: { control: 'boolean' },
    presence: { control: 'boolean' },
  },
  args: { cursors: 10, watching: false, presence: true },
} satisfies Meta<typeof MouseToggleExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The cursors' toggle for the header top bar. Not watching, it shows its slot (the header puts
 * presence's online count there) and the button; watching, the cursors' avatars instead of the
 * slot (at most 7, the rest as "+N") and a crossed-out button. Hidden while the socket is down.
 */
export const Default: Story = {}

export const Watching: Story = { args: { watching: true } }

/** Presence switched off: only the button, then the avatars. */
export const WithoutPresence: Story = { args: { presence: false } }
