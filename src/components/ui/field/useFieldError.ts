import type { MaybeRefOrGetter } from 'vue'

import { useFieldError as useRawFieldError, useSubmitCount } from 'vee-validate'
import { computed } from 'vue'

/** A path's error with `FormField`'s timing: hidden until the form's first submit. */
export function useFieldError(path: MaybeRefOrGetter<string>) {
  const error = useRawFieldError(path)
  const submitCount = useSubmitCount()
  return computed(() => (submitCount.value > 0 ? error.value : undefined))
}
