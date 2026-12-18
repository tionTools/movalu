import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { useArgs } from 'storybook/preview-api'

import { OnlineUsers } from '.'

const meta = {
  title: 'UI/OnlineUsers',
  component: OnlineUsers,
  argTypes: {
    online: { control: { type: 'number', min: 0 } },
    watching: { control: 'boolean' },
  },
  render: (args) => {
    const [, updateArgs] = useArgs()
    return {
      components: { OnlineUsers },
      setup: () => ({ args, onWatching: (watching: boolean) => updateArgs({ watching }) }),
      template: '<OnlineUsers v-bind="args" @update:watching="onWatching" />',
    }
  },
} satisfies Meta<typeof OnlineUsers>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Who is online, for the header. Off: the count from `presence:online`. The button beside it
 * toggles the others' cursors (`v-model:watching`); while on, their avatars (`mouse:snapshot`),
 * at most 7, and the rest of `cursors` as "+N"; `online` plays no part then.
 */
export const Default: Story = {
  args: {
    cursors: Array.from({ length: 10 }, (_, i) => ({
      id: `visitor-${i + 1}`,
      position: { x: 0, y: 0 },
    })),
    online: 12,
    watching: false,
  },
}
