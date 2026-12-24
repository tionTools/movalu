import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { VisitorTag } from '.'

const meta = {
  title: 'UI/VisitorTag',
  component: VisitorTag,
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
    detail: { control: 'text' },
  },
} satisfies Meta<typeof VisitorTag>

export default meta
type Story = StoryObj<typeof meta>

/** A logged-in visitor: avatar, name and, muted, the masked email. */
export const Default: Story = {
  args: { id: 'a1b2', label: 'Олена Петренко', detail: 'ol***o@g***.com' },
}

/** A guest: the masked IP in place of the email. */
export const Guest: Story = {
  args: { id: 'pXq3vR8mT2kL0aB9AAAB', label: 'Гість', detail: '93.184.*.*' },
}
