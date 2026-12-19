import type { ComputedRef, MaybeRefOrGetter } from 'vue'

import { createInjectionState } from '@vueuse/core'
import { computed, toValue } from 'vue'

const [provideFieldSetDisabled, injectFieldSetDisabled] = createInjectionState(
  (isDisabled: ComputedRef<boolean>) => isDisabled,
)

/**
 * A control's own `disabled` OR'd with every enclosing `FieldSet`'s. Controls that are not native form
 * elements need this — a native `<fieldset disabled>` only reaches `<input>`, `<button>` and friends.
 */
export function useFieldSetDisabled(sourceDisabled: MaybeRefOrGetter<boolean>) {
  const inherited = injectFieldSetDisabled()
  return computed(() => toValue(sourceDisabled) || (inherited?.value ?? false))
}

export function useProvideFieldSetDisabled(sourceDisabled: MaybeRefOrGetter<boolean>) {
  const isDisabled = useFieldSetDisabled(sourceDisabled)
  provideFieldSetDisabled(isDisabled)
  return isDisabled
}
