<script setup lang="ts">
import { PROFILE_NAME_MAX_LENGTH, profileNameSchema } from '@movalution/contracts'
import { useForm } from 'vee-validate'
import { ref } from 'vue'
import { z } from 'zod'

import { errorText, toApiError } from '@/api/errors'
import { useFormDialog } from '@/components/form-dialog'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import { FieldError, FieldSet, FormField } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/stores/auth'

const emit = defineEmits<{ saved: [] }>()

const authStore = useAuthStore()

const { handleSubmit, meta, isSubmitting, setErrors } = useForm({
  validationSchema: z.object({ name: profileNameSchema }),
  initialValues: { name: authStore.name ?? '' },
})

const { requestClose } = useFormDialog(() => meta.value.dirty, isSubmitting)

const formError = ref<string>()

const submit = handleSubmit(async ({ name }) => {
  formError.value = undefined
  if (!meta.value.dirty) return emit('saved')
  try {
    await authStore.updateProfile({ name })
    emit('saved')
  } catch (e) {
    const error = toApiError(e)
    if (error?.code === 'VALIDATION_FAILED') {
      setErrors(error.details.fieldErrors)
      formError.value = error.details.formErrors[0]
    } else if (error == null) {
      formError.value = errorText(null)
    }
  }
})
</script>

<template>
  <form class="flex flex-col" novalidate @submit="submit">
    <FieldSet :disabled="isSubmitting" class="px-6 py-2">
      <FormField v-slot="{ field }" name="name" label="Name">
        <Input v-bind="field" prose autocomplete="name" :maxlength="PROFILE_NAME_MAX_LENGTH" />
      </FormField>
      <FieldError :errors="[formError]" />
    </FieldSet>
    <DialogFooter>
      <Button variant="outline" :disabled="isSubmitting" @click="requestClose()">Cancel</Button>
      <Button type="submit" :loading="isSubmitting">Save</Button>
    </DialogFooter>
  </form>
</template>
