import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { toast } from 'vue-sonner'

import { Toaster } from '.'

interface ToastArgs {
  title: string
  description: string
  action: string
}

const meta = {
  title: 'UI/Sonner',
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    action: { control: 'text' },
  },
} satisfies Meta<ToastArgs>

export default meta
type Story = StoryObj<ToastArgs>

const TYPES = ['success', 'info', 'warning', 'error'] as const

/** Every status (success, info, warning, error) with the same title, description and action. */
export const Default: Story = {
  args: {
    title: 'Title',
    description: 'Description',
    action: 'Action',
  },
  render: (args) => ({
    components: { Toaster },
    setup: () => {
      onMounted(() =>
        watch(
          () => ({ ...args }),
          async ({ title, description, action }) => {
            for (const type of [...TYPES].reverse()) {
              toast[type](title, {
                id: type,
                description: description || undefined,
                action: action
                  ? { label: action, onClick: (event: MouseEvent) => event.preventDefault() }
                  : undefined,
                duration: Infinity,
              })
              await nextTick()
            }
          },
          { immediate: true },
        ),
      )
      onUnmounted(() => toast.dismiss())
      return { types: TYPES }
    },
    template: `<Toaster position="top-left" expand :visibleToasts="types.length" />`,
  }),
}

const EXAMPLES = [
  () => toast('Vote counted'),
  () =>
    toast('Your vote for Ї is in', {
      description:
        'Results update for everyone in real time, so the alphabet may change as you watch.',
    }),
  () => toast.info('Someone proposed a new variant for Ґ'),
  () =>
    toast.success('Your variant has been proposed', {
      description: 'Ї → Ji',
      action: { label: 'Undo', onClick: (event: MouseEvent) => event.preventDefault() },
    }),
  () => toast.warning('Log in to vote'),
  () => toast.error('Your vote could not be counted'),
]

/** Real Movalution copy: plain, with a description, and each status. */
export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Toaster },
    setup: () => {
      onMounted(async () => {
        for (const show of [...EXAMPLES].reverse()) {
          show()
          await nextTick()
        }
      })
      onUnmounted(() => toast.dismiss())
      return { count: EXAMPLES.length }
    },
    template: `<Toaster position="top-left" expand :gap="10" :visibleToasts="count" :duration="Infinity" />`,
  }),
}
