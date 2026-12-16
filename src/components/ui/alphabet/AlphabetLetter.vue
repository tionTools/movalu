<script setup lang="ts">
import { Check, Lock, Plus, Trash2 } from '@lucide/vue'
import { computed, type HTMLAttributes } from 'vue'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { AlphabetVariant } from '.'

import { REMOVAL_VOTE } from '.'

const props = withDefaults(
  defineProps<{
    source: string
    /** At least one, as abetka's schema requires. */
    variants: AlphabetVariant[]
    defaultVariantId?: string
    /** abetka: `false` means the letter is removed from the alphabet. */
    defaultVisible?: boolean
    removable?: boolean
    removalVotes?: number
    proposable?: boolean
    /** A variant `id` or `REMOVAL_VOTE`. */
    vote?: string
    class?: HTMLAttributes['class']
  }>(),
  { defaultVisible: true, removable: false, proposable: false },
)

const currentId = computed(() => props.defaultVariantId ?? props.variants[0]?.id)

// Still clickable: the dialog shows the variant's Unicode.
const locked = computed(() => props.variants.length <= 1 && !props.removable && !props.proposable)

function rowClass(current: boolean, voted: boolean) {
  return cn(
    'grid grid-cols-[1rem_1fr_auto] items-center gap-1 rounded-md px-1',
    current ? 'font-semibold text-foreground' : 'text-muted-foreground',
    voted && 'bg-success text-success-foreground',
  )
}
</script>

<template>
  <Button
    :class="cn('h-auto min-w-20 py-1.5', props.class)"
    :data-locked="locked || undefined"
    data-slot="alphabet-letter"
    variant="outline"
  >
    <span class="flex flex-col gap-1">
      <span class="flex items-center justify-center gap-1">
        <span class="text-base">{{ source }}</span>
        <Lock v-if="locked" aria-label="locked" />
        <Plus v-if="proposable" aria-label="you can propose your own variant" />
      </span>

      <span
        v-for="variant in variants"
        :key="variant.id"
        :class="rowClass(defaultVisible && variant.id === currentId, vote === variant.id)"
      >
        <Check v-if="vote === variant.id" aria-label="your vote" />
        <span v-else />
        <span class="text-left">{{ variant.target }}</span>
        <span v-if="variant.votes !== undefined" class="tabular-nums">{{ variant.votes }}</span>
      </span>

      <span
        v-if="removable || !defaultVisible"
        :class="rowClass(!defaultVisible, vote === REMOVAL_VOTE)"
      >
        <Check v-if="vote === REMOVAL_VOTE" aria-label="your vote" />
        <span v-else />
        <Trash2 aria-label="remove the letter" />
        <span v-if="removalVotes !== undefined" class="tabular-nums">{{ removalVotes }}</span>
      </span>
    </span>
  </Button>
</template>
