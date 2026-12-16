import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { RemoteCursor } from '.'

const meta = {
  title: 'UI/RemoteCursor',
  component: RemoteCursor,
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
  },
} satisfies Meta<typeof RemoteCursor>

export default meta
type Story = StoryObj<typeof meta>

/** Another visitor's cursor: the pointer in their colour, their tag always following below it. */
export const Default: Story = {
  args: { id: 'pXq3vR8mT2kL0aB9AAAB' },
}
