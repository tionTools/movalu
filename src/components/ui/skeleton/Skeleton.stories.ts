import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Skeleton } from '.'

const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  argTypes: {
    class: { control: 'text' },
  },
  args: {
    class: 'h-4 w-48',
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** The caller sets the size and shape through `class`. */
export const Default: Story = {}

/** A letter card while the alphabet loads. */
export const LetterCard: Story = {
  render: () => ({
    components: { Skeleton },
    template: `
      <div class="flex w-24 flex-col items-center gap-2 rounded-lg p-3 ring-1 ring-border">
        <Skeleton class="size-10" />
        <Skeleton class="h-3 w-12" />
      </div>
    `,
  }),
}
