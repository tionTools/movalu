import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Plus } from '@lucide/vue'

import { Button } from '@/components/ui/button'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '.'

// Ї's variants in abetka; the alphabet is the Ukrainian one.
const VARIANTS = ['Yi', 'Ï']
const ALPHABET = [...'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ']

function codePoints(text: string) {
  return [...text]
    .map((char) => `U+${char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`)
    .join(' ')
}

interface PlaygroundArgs {
  title?: string
  description?: string
  noClose?: boolean
  showCloseButton?: boolean
  leftAction?: boolean
  longBody?: boolean
}

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    noClose: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
    leftAction: { control: 'boolean' },
    longBody: { control: 'boolean' },
  },
  render: (args) => ({
    components: {
      Button,
      Dialog,
      DialogContent,
      DialogDescription,
      DialogFooter,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      Plus,
    },
    setup() {
      return { args, VARIANTS, ALPHABET, codePoints }
    },
    template: `
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader :noClose="args.noClose">
            <DialogTitle>{{ args.title }}</DialogTitle>
            <DialogDescription v-if="args.description">{{ args.description }}</DialogDescription>
          </DialogHeader>

          <div class="min-h-0 overflow-y-auto px-6 py-4">
            <ul v-if="args.longBody" class="text-sm">
              <li v-for="letter in ALPHABET" :key="letter" class="flex justify-between py-1">
                <span>{{ letter }}</span>
                <span class="text-muted-foreground tabular-nums">{{ codePoints(letter) }}</span>
              </li>
            </ul>
            <ul v-else class="text-sm">
              <li v-for="variant in VARIANTS" :key="variant" class="flex justify-between py-1">
                <span>{{ variant }}</span>
                <span class="text-muted-foreground tabular-nums">{{ codePoints(variant) }}</span>
              </li>
            </ul>
          </div>

          <DialogFooter :showCloseButton="args.showCloseButton">
            <template v-if="args.leftAction" #left>
              <Button variant="outline">
                <template #leadingIcon><Plus /></template>
                Propose your own
              </Button>
            </template>
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="button">Vote</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    `,
  }),
} satisfies Meta<PlaygroundArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Ї ї',
    description: 'Latin variants proposed for this letter, with their Unicode code points.',
    noClose: false,
    showCloseButton: false,
    leftAction: false,
    longBody: false,
  },
}

/** A secondary action on the left of the footer, apart from the Cancel / Vote pair. */
export const FooterLeftAction: Story = {
  args: {
    ...Default.args,
    leftAction: true,
  },
}

/** Long content (the whole alphabet): the body scrolls while the header and footer stay pinned. */
export const ScrollableBody: Story = {
  args: {
    ...Default.args,
    longBody: true,
  },
}
