import type { Meta, StoryObj } from '@storybook/vue3-vite'

import OnlineCountExample from './story/OnlineCountExample.vue'

const meta = {
  title: 'Features/OnlineCount',
  component: OnlineCountExample,
  argTypes: { online: { control: { type: 'number', min: 0 } } },
  args: { online: 12 },
} satisfies Meta<typeof OnlineCountExample>

export default meta
type Story = StoryObj<typeof meta>

/** How many are on the site, from presence. Alone in the top bar when cursors are switched off. */
export const Default: Story = {}
