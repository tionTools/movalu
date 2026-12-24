import type { Meta, StoryObj } from '@storybook/vue3-vite'

import OnlineCountExample from './story/OnlineCountExample.vue'

const meta = {
  title: 'Features/OnlineCount',
  component: OnlineCountExample,
  argTypes: {
    online: { control: { type: 'number', min: 0 } },
    pulse: { control: 'boolean' },
  },
  args: { online: 12, pulse: false },
} satisfies Meta<typeof OnlineCountExample>

export default meta
type Story = StoryObj<typeof meta>

/** How many are on the site, from presence. Alone in the top bar when cursors are switched off. */
export const Default: Story = {}

/** The dot pulses while this visitor's cursor position is being sent. */
export const SendingCursor: Story = { args: { pulse: true } }
