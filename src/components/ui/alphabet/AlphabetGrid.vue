<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div :class="cn('alphabet-grid', props.class)" data-slot="alphabet-grid">
    <div class="alphabet-grid-cells">
      <slot />
    </div>
  </div>
</template>

<style scoped>
/*
 * 36 cells: the 33 letters of the Ukrainian alphabet (removed ones included), the apostrophe, then
 * 2 free slots.
 * 36 fills every row at 3, 4, 6, 9 and 12 columns. A cell is never taller than wide nor flatter
 * than 4:3; between those, rows share the height the caller allows (`--alphabet-height`), so the
 * widest layouts fit on screen and narrow ones scroll.
 */
.alphabet-grid {
  container: alphabet / inline-size;
}

.alphabet-grid-cells {
  --columns: 3;
  --rows: 12;
  --gap: 0.5rem;
  --cell-width: calc((100cqw - (var(--columns) - 1) * var(--gap)) / var(--columns));
  --fit-height: calc(
    (var(--alphabet-height, 100svh) - (var(--rows) - 1) * var(--gap)) / var(--rows)
  );

  display: grid;
  gap: var(--gap);
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  grid-auto-rows: clamp(calc(var(--cell-width) * 0.75), var(--fit-height), var(--cell-width));
}

@container alphabet (width >= 28rem) {
  .alphabet-grid-cells {
    --columns: 4;
    --rows: 9;
  }
}

@container alphabet (width >= 40rem) {
  .alphabet-grid-cells {
    --columns: 6;
    --rows: 6;
  }
}

@container alphabet (width >= 56rem) {
  .alphabet-grid-cells {
    --columns: 9;
    --rows: 4;
  }
}

@container alphabet (width >= 72rem) {
  .alphabet-grid-cells {
    --columns: 12;
    --rows: 3;
  }
}
</style>
