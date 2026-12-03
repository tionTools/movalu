import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { ArrowLeft, ArrowRight, Plus, Vote } from '@lucide/vue'
import { computed } from 'vue'

import Button from './Button.vue'

const VARIANTS = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const
const SIZES = ['lg', 'default', 'sm', 'xs'] as const

const ICONS = { ArrowLeft, ArrowRight, Plus, Vote }
type IconOption = keyof typeof ICONS | 'none'

interface PlaygroundArgs {
  variant?: (typeof VARIANTS)[number]
  size?: (typeof SIZES)[number]
  icon?: boolean
  loading?: boolean
  disabled?: boolean
  label?: string
  leadingIcon?: IconOption
  trailingIcon?: IconOption
}

const meta = {
  title: 'UI/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: [...VARIANTS] },
    size: { control: 'select', options: [...SIZES] },
    icon: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    leadingIcon: { control: 'select', options: ['none', ...Object.keys(ICONS)] },
    trailingIcon: { control: 'select', options: ['none', ...Object.keys(ICONS)] },
  },
  render: (args) => ({
    components: { Button },
    setup() {
      const leading = computed(() =>
        args.leadingIcon && args.leadingIcon !== 'none' ? ICONS[args.leadingIcon] : null,
      )
      const trailing = computed(() =>
        args.trailingIcon && args.trailingIcon !== 'none' ? ICONS[args.trailingIcon] : null,
      )
      const buttonArgs = computed(() => {
        const {
          label: _label,
          leadingIcon: _leadingIcon,
          trailingIcon: _trailingIcon,
          ...rest
        } = args
        return rest
      })
      return { args, buttonArgs, leading, trailing }
    },
    template: `
      <Button v-bind="buttonArgs">
        <template v-if="leading" #leadingIcon><component :is="leading" /></template>
        {{ args.label ?? 'Button' }}
        <template v-if="trailing" #trailingIcon><component :is="trailing" /></template>
      </Button>
    `,
  }),
} satisfies Meta<PlaygroundArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'default',
    icon: false,
    label: 'Button',
    leadingIcon: 'none',
    trailingIcon: 'none',
  },
}

/** Every variant side by side; switch the Scheme toolbar to check light and dark. */
export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Button },
    setup() {
      return { VARIANTS }
    },
    template: `
      <div class="flex flex-wrap items-center gap-4">
        <Button v-for="variant in VARIANTS" :key="variant" :variant>{{ variant }}</Button>
      </div>
    `,
  }),
}

/** The size ladder: lg 36px, default 32px, sm 28px, xs 24px. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Button },
    setup() {
      return { SIZES }
    },
    template: `
      <div class="flex flex-wrap items-end gap-4">
        <Button v-for="size in SIZES" :key="size" :size>{{ size }}</Button>
      </div>
    `,
  }),
}

/** Leading and trailing icon slots — paddings adjust via child selectors. */
export const WithIcons: Story = {
  args: { size: 'default' },
  parameters: { controls: { include: ['size'] } },
  render: (args) => ({
    components: { ArrowLeft, ArrowRight, Button, Vote },
    setup() {
      return { args, VARIANTS }
    },
    template: `
      <div class="flex flex-col gap-4">
        <div v-for="variant in VARIANTS" :key="variant" class="flex items-center gap-4">
          <Button :size="args.size" :variant>
            <template #leadingIcon><ArrowLeft /></template>
            Label
            <template #trailingIcon><ArrowRight /></template>
          </Button>
          <Button :size="args.size" :variant>
            <template #leadingIcon><Vote /></template>
            Label
          </Button>
          <Button :size="args.size" :variant>
            Label
            <template #trailingIcon><ArrowRight /></template>
          </Button>
        </div>
      </div>
    `,
  }),
}

/** Icon-only buttons: the `icon` prop + the regular size ladder; each needs an aria-label. */
export const IconOnly: Story = {
  args: { loading: false, disabled: false },
  parameters: { controls: { include: ['loading', 'disabled'] } },
  render: (args) => ({
    components: { Button, Plus },
    setup() {
      return { args, SIZES, VARIANTS }
    },
    template: `
      <div class="flex flex-col gap-4">
        <div v-for="variant in VARIANTS" :key="variant" class="flex items-center gap-4">
          <Button
            v-for="size in SIZES"
            :key="size"
            :disabled="args.disabled"
            :loading="args.loading"
            :size
            :variant
            aria-label="Add"
            icon
          >
            <Plus />
          </Button>
        </div>
      </div>
    `,
  }),
}

/** Loading: disabled look; spinners replace the icon slots. */
export const Loading: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { ArrowLeft, ArrowRight, Button, Plus },
    setup() {
      return { VARIANTS }
    },
    template: `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-4">
          <Button v-for="variant in VARIANTS" :key="variant" :variant loading>Label</Button>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <Button v-for="variant in VARIANTS" :key="variant" :variant loading>
            <template #leadingIcon><ArrowLeft /></template>
            Label
            <template #trailingIcon><ArrowRight /></template>
          </Button>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <Button v-for="variant in VARIANTS" :key="variant" :variant aria-label="Add" icon loading><Plus /></Button>
        </div>
      </div>
    `,
  }),
}

export const Disabled: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { Button },
    setup() {
      return { VARIANTS }
    },
    template: `
      <div class="flex flex-wrap items-center gap-4">
        <Button v-for="variant in VARIANTS" :key="variant" :variant disabled>Label</Button>
      </div>
    `,
  }),
}
