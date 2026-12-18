import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import AccountMenuExample from './story/AccountMenuExample.vue'

const meta = {
  title: 'Features/AccountMenu',
  component: AccountMenuExample,
  argTypes: {
    state: { control: 'select', options: ['checking', 'guest', 'authorized'] },
    name: { control: 'text' },
    avatar: { control: 'text' },
  },
  args: {
    state: 'guest',
    name: 'Olena',
    onLogin: fn(),
    onSettings: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs()
    return {
      components: { AccountMenuExample },
      setup: () => ({
        args,
        // The layout opens its login dialog; the story just logs in.
        onLogin: () => {
          args.onLogin?.()
          updateArgs({ state: 'authorized' })
        },
      }),
      template: `<AccountMenuExample v-bind="args" @login="onLogin" />`,
    }
  },
} satisfies Meta<typeof AccountMenuExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The header's login state, read from `authStore` (the story sets it). `checking`: a skeleton
 * until `GET /me` answers. Guest: "Log in" emits `login`. Logged in: the avatar opens Settings
 * (`settings`) and Log out, which asks for confirmation itself (`ConfirmDialog`). The layout owns
 * the login and settings dialogs.
 */
export const Default: Story = {}
