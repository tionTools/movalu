import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { DotPulse } from '.'

const meta = {
  title: 'UI/DotPulse',
  component: DotPulse,
  argTypes: {
    status: { control: 'select', options: ['online', 'offline'] },
    pulse: { control: 'boolean' },
  },
  args: { status: 'online', pulse: true },
} satisfies Meta<typeof DotPulse>

export default meta
type Story = StoryObj<typeof meta>

/** A status dot, decorative (`aria-hidden`): the text beside it says the status. The ping honours reduced motion. */
export const Default: Story = {}

export const Statuses: Story = {
  render: () => ({
    components: { DotPulse },
    template: `
      <div class="flex items-center gap-4 text-sm">
        <span class="flex items-center gap-1.5"><DotPulse status="online" /> 12 онлайн</span>
        <span class="flex items-center gap-1.5"><DotPulse status="offline" /> офлайн</span>
        <span class="flex items-center gap-1.5"><DotPulse status="online" :pulse="false" /> no pulse</span>
      </div>
    `,
  }),
}
