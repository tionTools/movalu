import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { AlphabetGrid } from '.'

// The 33 letters, then the apostrophe: not a letter, but it needs a Latin form too.
const UKRAINIAN = [...'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ', 'ʼ']

const meta = {
  title: 'UI/AlphabetGrid',
  component: AlphabetGrid,
  parameters: { layout: 'fullscreen' },
  render: () => ({
    components: { AlphabetGrid },
    setup: () => ({ letters: UKRAINIAN }),
    template: `
      <div class="container py-4">
        <AlphabetGrid class="[--alphabet-height:calc(100dvh-2rem)]">
          <div
            v-for="letter in letters"
            :key="letter"
            class="grid place-items-center rounded-lg ring-1 ring-border @container-size"
          >
            <span class="text-[min(50cqw,50cqh)] leading-none">{{ letter }}</span>
          </div>
          <div
            class="col-span-2 grid place-items-center rounded-lg bg-muted text-sm text-muted-foreground"
          >
            Two slots merged
          </div>
        </AlphabetGrid>
      </div>
    `,
  }),
} satisfies Meta<typeof AlphabetGrid>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The 33 letters and the apostrophe, then the 2 free slots merged with `col-span-2`. Resize the frame:
 * 3, 4, 6, 9 or 12 columns by width, every row full. Wide screens fit on one screen; narrow ones
 * scroll. A cell stays between 4:3 and square.
 */
export const Default: Story = {}
