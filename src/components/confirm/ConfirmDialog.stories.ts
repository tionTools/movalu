import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { type ConfirmOptions, useConfirmStore } from '@/stores/confirm'

import ConfirmDialog from './ConfirmDialog.vue'

const meta = {
  title: 'Features/ConfirmDialog',
  parameters: { controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const RELOAD: Partial<ConfirmOptions> = {
  title: 'Movalution has been updated',
  description: 'Reload the page to keep voting and see who is online.',
  confirmText: 'Reload',
  cancelText: false,
  status: 'info',
  action: () => window.location.reload(),
}

function render(scenario: () => void, label: string) {
  return () => ({
    components: { Button, ConfirmDialog, Toaster },
    setup: () => ({ run: scenario, label }),
    template: `
      <div class="p-4"><Button @click="run">{{ label }}</Button></div>
      <ConfirmDialog />
      <Toaster position="top-right" />
    `,
  })
}

/** Logging out: Cancel closes, "Log out" shows a spinner while the request runs, then closes. */
export const Default: Story = {
  render: render(() => {
    void useConfirmStore().confirm({
      title: 'Log out?',
      description: 'You can log in again at any time.',
      confirmText: 'Log out',
      action: () => wait(1000),
    })
  }, 'Log out'),
}

/** The action fails: the dialog stays open with `errorText`, and "Log out" can be tried again. */
export const ActionFails: Story = {
  render: render(() => {
    void useConfirmStore().confirm({
      title: 'Log out?',
      confirmText: 'Log out',
      errorText: 'Could not log out. Try again.',
      action: async () => {
        await wait(600)
        throw new Error('failed')
      },
    })
  }, 'Log out (fails)'),
}

/** `cancelText: false`: no Cancel, Escape and click outside do nothing; only "Reload" closes it. */
export const Undismissable: Story = {
  render: render(() => void useConfirmStore().confirm(RELOAD), 'Site updated'),
}

/**
 * Logging out while the server has moved to other contracts: the request answers 409, the
 * reload alert can't open over the logout one, so it becomes a toast that only "Reload" closes,
 * and the logout dialog shows its error.
 */
export const AlertWhileOneIsOpen: Story = {
  render: render(() => {
    const confirmStore = useConfirmStore()
    void confirmStore.confirm({
      title: 'Log out?',
      confirmText: 'Log out',
      errorText: 'Could not log out. Try again.',
      action: async () => {
        await wait(600)
        void confirmStore.confirm(RELOAD)
        throw new Error('409')
      },
    })
  }, 'Log out after a site update'),
}
