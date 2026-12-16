<script setup lang="ts">
import type { AlertDialogCancelProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

import { reactiveOmit } from '@vueuse/core'
import { AlertDialogCancel } from 'reka-ui'

import { Button } from '@/components/ui/button'

const props = defineProps<AlertDialogCancelProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = reactiveOmit(props, 'class')
</script>

<template>
  <AlertDialogCancel v-bind="delegatedProps" asChild>
    <Button :class="props.class" variant="outline">
      <slot />
    </Button>
  </AlertDialogCancel>
</template>
