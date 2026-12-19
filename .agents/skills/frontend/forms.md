# Forms (vee-validate 5 + Zod)

Paths are under `src`. vee-validate 5 (beta) takes Zod 4 schemas directly (Standard Schema), no
adaptor. Every form follows three rules:

1. **No errors before the first submit, then live.** The first submit shows every error and
   focuses the first invalid field; from then on each field re-validates as it changes.
   `FormField` does this (`useSubmitCount`), so forms add nothing. Its error is `silent` (no
   `role="alert"`): the focused field reads it through `aria-describedby`.
2. **Submit waits for async validation**, then submits if valid: checks live in the schema and
   `handleSubmit` awaits them.
3. **Submit is never disabled by validation** (no `!meta.valid`): a failed submit is how errors
   appear.

- `useForm({ validationSchema, initialValues })`. The schema is built from the contract's
  schemas (`profileNameSchema`), never a local copy of a wire rule.
- The `<form>` is `novalidate`: a native constraint would cancel the submit before
  `handleSubmit` counts it, so no error would show.
- Every field is a `<FormField name="…" v-slot="{ field }">` (`components/ui/field`) with the
  control bound by `v-bind="field"`. Forms never call `useField`.
- Dirty state is `meta.dirty`; in a `FormDialog` pass it to `useFormDialog` (dialogs.md).
- An error shown outside a `FormField` uses `useFieldError` (same timing).

- **Error texts are ours, by issue code** (`i18n/zod.ts`, `z.config({ customError })`, keys
  `validation.*`). A form that can hit an untranslated issue adds its text there; anything else
  falls back to Zod's English. Never write a message into a schema: contracts schemas carry none.
  A shown error keeps its language until the field re-validates.

- **Saving.** The store action rethrows; the form maps the failure: `VALIDATION_FAILED` →
  `setErrors(details.fieldErrors)` onto the fields and `formErrors[0]` into a form-level
  `FieldError`; no answer at all → `errors.NETWORK` there. A 5xx (toast), `UNAUTHORIZED` (session
  gone) and `CONTRACTS_MISMATCH` are handled by the API client, so the form shows nothing more.
  `isSubmitting` disables the `FieldSet` and is the `FormDialog`'s busy state.

Open: the server's own field error texts come in English, untranslated.
