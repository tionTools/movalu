import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import { AccountMenu } from '.'

const meta = {
  title: 'UI/AccountMenu',
  component: AccountMenu,
  argTypes: {
    authorized: { control: 'select', options: [null, false, true] },
    pending: { control: 'boolean' },
    userId: { control: 'text' },
    userName: { control: 'text' },
    userAvatar: { control: 'text' },
  },
  args: {
    authorized: false,
    userId: 'visitor-1',
    userName: 'visitor-1',
    pending: false,
    onLogin: fn(),
    onSettings: fn(),
    onLogout: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs()
    return {
      components: { AccountMenu },
      setup: () => ({
        args,
        // The caller opens its login dialog; the story just logs in.
        onLogin: () => {
          args.onLogin?.()
          updateArgs({ authorized: true })
        },
        onLogout: () => {
          args.onLogout?.()
          updateArgs({ authorized: false })
        },
      }),
      template: `
        <div class="flex justify-end p-4">
          <AccountMenu v-bind="args" @login="onLogin" @logout="onLogout" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof AccountMenu>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Login state for the header. Logged out: "Log in" emits `login`. Logged in: the avatar opens a
 * menu with Settings (`settings`) and Log out (`logout`). `authorized: null` (not known yet)
 * renders nothing. No dialogs and no requests inside: the caller owns both.
 */
export const Default: Story = {}
