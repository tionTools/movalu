import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ConnectionStatusExample from './story/ConnectionStatusExample.vue'

const meta = {
  title: 'Features/ConnectionStatus',
  component: ConnectionStatusExample,
  argTypes: { reconnecting: { control: 'boolean' } },
  args: { reconnecting: false },
} satisfies Meta<typeof ConnectionStatusExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Shown only while the socket is down, except when a hidden tab closed it on purpose: "офлайн" and
 * a reconnect button that spins while an attempt is under way, socket.io's own retries included.
 * Click it to see the status go away.
 */
export const Offline: Story = {}

export const Reconnecting: Story = { args: { reconnecting: true } }
