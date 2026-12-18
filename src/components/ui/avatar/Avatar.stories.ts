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
    size: { control: 'select', options: ['xs', 'xl'] },
    id: { control: 'text' },
    name: { control: 'text' },
    src: { control: 'text' },
    color: { control: 'select', options: [...COLORS], mapping: { 'by id': undefined } },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** An anonymous visitor: no name or initials, only a background the `id` picks from the avatar palette. */
export const Default: Story = {
  args: { id: 'visitor-1' },
}

/** A person, `xl`: their picture; without one the initials of the first and last word; without a name an icon. */
export const Xl: Story = {
  args: { size: 'xl', name: 'Olena Petrenko' },
  render: () => ({
    components: { Avatar },
    template: `
      <div class="flex items-center gap-3">
        <Avatar size="xl" name="Olena Petrenko" />
        <Avatar size="xl" name="Тарас" />
        <Avatar size="xl" name="Mariia Anna Koval" color="yellow" />
        <Avatar size="xl" id="visitor-7" />
        <Avatar size="xl" name="Olena Petrenko" src="https://broken.invalid/a.png" />
      </div>
    `,
  }),
}
