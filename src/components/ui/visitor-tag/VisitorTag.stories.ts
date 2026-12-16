import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { VisitorTag } from '.'

const meta = {
  title: 'UI/VisitorTag',
  component: VisitorTag,
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
  },
} satisfies Meta<typeof VisitorTag>

export default meta
type Story = StoryObj<typeof meta>

/** A visitor: their avatar and a label, the id until the server sends something better. */
export const Default: Story = {
  args: { id: 'pXq3vR8mT2kL0aB9AAAB' },
}
