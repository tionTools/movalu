import type { Meta, StoryObj } from '@storybook/vue3-vite'

import OnlineUsersExample from './story/OnlineUsersExample.vue'

const meta = {
  title: 'Features/OnlineUsers',
  component: OnlineUsersExample,
  argTypes: {
    state: { control: 'select', options: ['online', 'offline', 'reconnecting'] },
    online: { control: { type: 'number', min: 0 } },
    cursors: { control: { type: 'number', min: 0 } },
    watching: { control: 'boolean' },
  },
  args: { state: 'online', online: 12, cursors: 10, watching: false },
} satisfies Meta<typeof OnlineUsersExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Who is online, for the header top bar, read from the socket, presence and mouse stores (the
 * story sets them). Connected: the online count, or while watching the cursors' avatars (at most
 * 7, the rest as "+N"). Not connected: "офлайн" and a reconnect button that spins while an attempt
 * is under way, socket.io's own retries included.
 */
export const Default: Story = {}

export const Offline: Story = { args: { state: 'offline' } }

export const Reconnecting: Story = { args: { state: 'reconnecting' } }

export const Watching: Story = { args: { watching: true } }
