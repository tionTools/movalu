# Dialogs and the unsaved-changes guard

Paths are under `src`.

- **Kit:** `components/ui/dialog` and `components/ui/alert-dialog` (reka-ui). `DialogHeader` has
  the close X (`noClose`, `closeDisabled`); `DialogFooter` has a `left` slot; `AlertDialogHeader`
  takes a `status` (`success`, `info`, `warning`, `warning-2`, `failed`) for its icon.
- **One confirmation dialog for the app:** `ConfirmDialog` (`components/confirm`) is mounted once in
  `App.vue` and driven by `useConfirmStore().confirm({...})`, which resolves to a boolean. Never
  mount a second one in the app; a story that needs it renders its own.
- **Every form dialog is a `FormDialog`** (`components/form-dialog`); never re-implement
  click-outside or confirm handling per dialog. The form inside calls
  `useFormDialog(isDirty, isBusy)` and closes through `requestClose()`. While dirty, click-outside
  does nothing and the X, Escape and Cancel ask "Discard unsaved changes?"; while busy nothing
  closes it.
- **A confirm button never auto-closes:** use a plain `Button`, not `AlertDialogAction`; reka's
  action closes on click and races the caller's own close (`ConfirmDialog.vue`).
- Example: `Patterns/FormDialog` story (`components/form-dialog/story/`).

Not ported yet: `DialogForm` and `DeleteDialog` (need an `Alert` component), route-navigation
blocking while a form is dirty (`useNavigationBlock`; no routed forms yet), and an `Input` (the
story uses a raw `<input>`).
