import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Mail, Search, Sparkles } from '@lucide/vue'

import { Input } from '.'

const meta = {
  title: 'UI/Input',
  component: Input,
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Both sizes × empty, filled, error and disabled. Hover and focus are interactive. */
export const Default: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Input },
    template: `
      <div class="flex gap-12">
        <div class="flex w-62 flex-col gap-4">
          <span class="text-xs text-muted-foreground uppercase">Default</span>
          <Input placeholder="Латинський варіант" />
          <Input defaultValue="Ž" />
          <Input aria-invalid="true" placeholder="Латинський варіант" />
          <Input placeholder="Латинський варіант" disabled />
        </div>
        <div class="flex w-62 flex-col gap-4">
          <span class="text-xs text-muted-foreground uppercase">sm</span>
          <Input size="sm" placeholder="Латинський варіант" />
          <Input size="sm" defaultValue="Ž" />
          <Input size="sm" aria-invalid="true" placeholder="Латинський варіант" />
          <Input size="sm" placeholder="Латинський варіант" disabled />
        </div>
      </div>
    `,
  }),
}

/**
 * Icons and hints through the `leading` and `trailing` slots. `prose` turns on spellcheck and
 * capitalisation for free text (a comment, a reason for a variant); without it the input is set
 * up for identifiers and single letters.
 */
export const Slots: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Input, Mail, Search, Sparkles },
    template: `
      <div class="flex w-80 flex-col gap-4">
        <Input placeholder="Пошук літери">
          <template #leading><Search /></template>
        </Input>
        <Input placeholder="Ваш варіант для «ж»">
          <template #trailing><span>1–2 символи</span><Sparkles /></template>
        </Input>
        <Input prose placeholder="Чому саме цей варіант?" />
        <Input type="email" placeholder="Email">
          <template #leading><Mail /></template>
        </Input>
      </div>
    `,
  }),
}
