import type { Meta, StoryObj } from '@storybook/vue3-vite'

import MouseToggleExample from './story/MouseToggleExample.vue'

const meta = {
  title: 'Features/MouseToggle',
  component: MouseToggleExample,
  argTypes: {
    cursors: { control: { type: 'number', min: 0 } },
    watching: { control: 'boolean' },
  },
  args: { cursors: 10, watching: false },
} satisfies Meta<typeof MouseToggleExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The cursors' toggle for the header top bar: the button; watching, also the cursors' avatars (at
 * most 7, the rest as "+N") and a crossed-out button. Hidden while the socket is down.
 */
export const Default: Story = {}

export const Watching: Story = { args: { watching: true } }
