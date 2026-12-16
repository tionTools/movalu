import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Logo } from '.'

const meta = {
  title: 'UI/Logo',
  component: Logo,
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

/** The logo, `src/assets/ua-logo.svg`, at the size the caller gives it (`class="h-12"` here). */
export const Default: Story = {
  args: { class: 'h-12' },
}
