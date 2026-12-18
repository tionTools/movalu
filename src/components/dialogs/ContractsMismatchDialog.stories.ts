import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { watchEffect } from 'vue'

import { useContractsStore } from '@/stores/contracts'

import ContractsMismatchDialog from './ContractsMismatchDialog.vue'

const meta = {
  title: 'Features/ContractsMismatchDialog',
  argTypes: {
    mismatch: { control: 'boolean' },
  },
  args: {
    mismatch: true,
  },
  render: (args) => ({
    components: { ContractsMismatchDialog },
    setup() {
      const contractsStore = useContractsStore()
      watchEffect(() => contractsStore.$patch({ mismatch: args.mismatch }))
    },
    template: '<ContractsMismatchDialog />',
  }),
} satisfies Meta<{ mismatch: boolean }>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Opens when the server answers `CONTRACTS_MISMATCH` (HTTP 409 or the socket's `connect_error`).
 * It can't be dismissed; "Reload" reloads the page (here, the story's frame).
 */
export const Default: Story = {}
