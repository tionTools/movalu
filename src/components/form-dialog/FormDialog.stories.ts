import type { Meta, StoryObj } from '@storybook/vue3-vite'

import FormDialogExample from './story/FormDialogExample.vue'

const meta = {
  title: 'Patterns/FormDialog',
  component: FormDialogExample,
} satisfies Meta<typeof FormDialogExample>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Edit the field, then close with the X, Escape or Cancel: a confirmation asks before the changes
 * are lost. A click outside does nothing while the form is dirty. Without changes it just closes.
 */
export const UnsavedChanges: Story = {}
