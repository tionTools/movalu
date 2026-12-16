import type { Meta, StoryObj } from '@storybook/vue3-vite'

import MouseObserveExample from './story/MouseObserveExample.vue'

const meta = {
  title: 'Features/MouseObserve',
  component: MouseObserveExample,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    visitors: { control: { type: 'range', min: 0, max: 12 } },
    moving: { control: 'boolean' },
  },
} satisfies Meta<typeof MouseObserveExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The shared-cursors overlay with the socket faked: `visitors` cursors circle the page as if
 * `mouse:moved` kept arriving. The bottom-left panel shows your own position, sent throttled.
 */
export const Default: Story = {
  args: { visitors: 5, moving: true },
}
