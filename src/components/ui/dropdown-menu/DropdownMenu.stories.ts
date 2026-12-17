import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Languages } from '@lucide/vue'
import { ref } from 'vue'

import { Button } from '@/components/ui/button'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '.'

const SIDES = ['bottom', 'top', 'right', 'left'] as const
const ALIGNS = ['start', 'center', 'end'] as const

// The planned language switcher: Ukrainian, English and Ukrainian in the community's Latin alphabet.
const LANGUAGES = [
  { value: 'uk', label: 'Українська' },
  { value: 'en', label: 'English' },
  { value: 'uk-latn', label: 'Ukrainian (Latin)' },
]

interface PlaygroundArgs {
  side?: (typeof SIDES)[number]
  align?: (typeof ALIGNS)[number]
}

const meta = {
  title: 'UI/DropdownMenu',
  component: DropdownMenu,
  argTypes: {
    side: { control: 'select', options: [...SIDES] },
    align: { control: 'select', options: [...ALIGNS] },
  },
  args: { side: 'bottom', align: 'end' },
  render: (args) => ({
    components: {
      Button,
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuLabel,
      DropdownMenuRadioGroup,
      DropdownMenuRadioItem,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      Languages,
    },
    setup() {
      const language = ref('uk')
      return { args, language, LANGUAGES }
    },
    template: `
      <div class="p-40">
        <DropdownMenu defaultOpen>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm"><Languages /> {{ language }}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent :side="args.side" :align="args.align" :sideOffset="8">
            <DropdownMenuLabel>Language</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup v-model="language">
              <DropdownMenuRadioItem v-for="item in LANGUAGES" :key="item.value" :value="item.value">
                {{ item.label }}
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    `,
  }),
} satisfies Meta<PlaygroundArgs>

export default meta
type Story = StoryObj<typeof meta>

/** Language switcher for the header: a radio group, open by default. */
export const Default: Story = {}
