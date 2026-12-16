import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Avatar } from '.'

const COLORS = [
  'by id',
  'brown',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'pink',
  'red',
] as const

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  argTypes: {
    id: { control: 'text' },
    color: { control: 'select', options: [...COLORS], mapping: { 'by id': undefined } },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** An anonymous visitor: no name or initials, only a background the `id` picks from the avatar palette. */
export const Default: Story = {
  args: { id: 'visitor-1' },
}
