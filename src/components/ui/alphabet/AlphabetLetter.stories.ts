import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { AlphabetLetter, REMOVAL_VOTE } from '.'

const meta = {
  title: 'UI/AlphabetLetter',
  component: AlphabetLetter,
  argTypes: {
    source: { control: 'text' },
    variants: { control: 'object' },
    defaultVariantId: { control: 'text' },
    defaultVisible: { control: 'boolean' },
    removable: { control: 'boolean' },
    removalVotes: { control: 'number' },
    proposable: { control: 'boolean' },
    vote: { control: 'select', options: [undefined, 'yi', 'latin-i-diaeresis', REMOVAL_VOTE] },
  },
} satisfies Meta<typeof AlphabetLetter>

export default meta
type Story = StoryObj<typeof meta>

/**
 * `Ї` as abetka has it, with made-up vote counts. Leave one variant with `removable` and
 * `proposable` off to see a locked letter (still clickable); `vote` marks the user's choice.
 */
export const Default: Story = {
  args: {
    source: 'Ї',
    variants: [
      { id: 'yi', target: 'Yi', votes: 12 },
      { id: 'latin-i-diaeresis', target: 'Ï', votes: 5 },
    ],
    defaultVariantId: 'yi',
    defaultVisible: true,
    removable: true,
    removalVotes: 1,
    proposable: true,
    vote: 'yi',
  },
}
