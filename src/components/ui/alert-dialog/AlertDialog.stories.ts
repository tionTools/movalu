import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { Star } from '@lucide/vue'

import { Button } from '@/components/ui/button'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '.'

const STATUSES = ['success', 'info', 'warning', 'warning-2', 'failed'] as const

interface PlaygroundArgs {
  title?: string
  description?: string
  destructive?: boolean
  status?: (typeof STATUSES)[number] | 'slot' | 'none'
  centered?: boolean
  footer?: 'default' | 'start' | 'stack'
  buttons?: 1 | 2 | 3
  action?: string
  cancel?: string
  extra?: string
}

const meta = {
  title: 'UI/AlertDialog',
  component: AlertDialog,
  args: {
    title: 'Withdraw your vote for Ї?',
    description: 'You can vote again at any time.',
    destructive: false,
    status: 'none',
    centered: false,
    footer: 'default',
    buttons: 2,
    action: 'Withdraw',
    cancel: 'Keep my vote',
    extra: 'How voting works',
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    destructive: { control: 'boolean' },
    status: { control: 'select', options: ['none', ...STATUSES, 'slot'] },
    centered: { control: 'boolean' },
    footer: { control: 'select', options: ['default', 'start', 'stack'] },
    buttons: { control: 'inline-radio', options: [1, 2, 3] },
    action: { control: 'text' },
    cancel: { control: 'text' },
    extra: { control: 'text' },
  },
  render: (args) => ({
    components: {
      AlertDialog,
      AlertDialogAction,
      AlertDialogCancel,
      AlertDialogContent,
      AlertDialogDescription,
      AlertDialogFooter,
      AlertDialogHeader,
      AlertDialogTitle,
      AlertDialogTrigger,
      Button,
      Star,
    },
    setup() {
      return { args }
    },
    template: `
      <AlertDialog defaultOpen>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Open alert</Button>
        </AlertDialogTrigger>
        <AlertDialogContent :class="{ 'min-w-72 max-w-72': args.centered }">
          <AlertDialogHeader
            :align="args.centered ? 'center' : 'left'"
            :status="args.status === 'none' || args.status === 'slot' ? undefined : args.status"
          >
            <template v-if="args.status === 'slot'" #icon>
              <Star class="text-muted-foreground" />
            </template>
            <AlertDialogTitle>{{ args.title }}</AlertDialogTitle>
            <AlertDialogDescription>{{ args.description }}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter :variant="args.footer">
            <template v-if="args.footer === 'stack'">
              <Button v-if="args.destructive" variant="destructive">{{ args.action }}</Button>
              <AlertDialogAction v-else>{{ args.action }}</AlertDialogAction>
              <AlertDialogCancel v-if="args.buttons > 1">{{ args.cancel }}</AlertDialogCancel>
              <Button v-if="args.buttons > 2" class="mt-3" variant="outline">{{ args.extra }}</Button>
            </template>
            <template v-else-if="args.footer === 'start'">
              <Button v-if="args.destructive" variant="destructive">{{ args.action }}</Button>
              <AlertDialogAction v-else>{{ args.action }}</AlertDialogAction>
              <AlertDialogCancel v-if="args.buttons > 1">{{ args.cancel }}</AlertDialogCancel>
              <Button v-if="args.buttons > 2" class="ml-auto" variant="outline">{{ args.extra }}</Button>
            </template>
            <template v-else>
              <Button v-if="args.buttons > 2" class="mr-auto" variant="outline">{{ args.extra }}</Button>
              <AlertDialogCancel v-if="args.buttons > 1">{{ args.cancel }}</AlertDialogCancel>
              <Button v-if="args.destructive" variant="destructive">{{ args.action }}</Button>
              <AlertDialogAction v-else>{{ args.action }}</AlertDialogAction>
            </template>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    `,
  }),
} satisfies Meta<PlaygroundArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** The ConfirmDialog composition: destructive confirm action next to the outline cancel. */
export const Destructive: Story = {
  args: {
    title: 'Withdraw your proposal?',
    description: 'Ï for Ї will be removed together with the votes it has collected.',
    destructive: true,
    action: 'Withdraw',
    cancel: 'Keep it',
  },
}

/** `status` picks the icon and its colour; `slot` shows a custom icon passed through `#icon`. */
export const WithStatusIcon: Story = {
  args: {
    title: 'Г already uses G',
    description: 'With G for Ґ too, converting back to Cyrillic can no longer tell the two apart.',
    status: 'warning',
    buttons: 3,
    action: 'Propose anyway',
    cancel: 'Change it',
    extra: 'Read the manifesto',
  },
}

/** The small centered variant: 40px icon, centered texts, stacked full-width footer. */
export const Centered: Story = {
  args: {
    title: 'Vote counted',
    description: 'Your vote for Yi as the Latin Ї is in.',
    status: 'success',
    centered: true,
    footer: 'stack',
    buttons: 1,
    action: 'Done',
  },
}
