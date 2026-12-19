# Dialogs and the unsaved-changes guard

Paths are under `src`.

- **Kit:** `components/ui/dialog` and `components/ui/alert-dialog` (reka-ui). `DialogHeader` has
  the close X (`noClose`, `closeDisabled`); `DialogFooter` has a `left` slot; `AlertDialogHeader`
  takes a `status` (`success`, `info`, `warning`, `warning-2`, `failed`) for its icon.
- **Every alert dialog goes through `ConfirmDialog`** (`components/confirm`), mounted once in
  `App.vue` and driven by `useConfirmStore().confirm({...})`, which resolves to a boolean. Never
  mount a second one or a bare `AlertDialog` in the app; a story that needs it renders its own.
  - `action` runs on confirm with a spinner; if it throws, the dialog stays open with
    `errorText`. A store action used there must rethrow (`authStore.logout`).
  - `cancelText: false` makes it undismissable: no Cancel, Escape and click outside do nothing.
  - **Only one alert is open at a time. A `confirm()` while one is open becomes a toast** with the
    same title, description and action button (status → toast type). A dismissible one closes on
    its own after the usual time; an undismissable one stays, with no countdown, until its action
    is clicked. **Write every alert so it still works as a toast**: short title, the action's
    label as its only button, nothing that needs the dialog's layout.
  - Story: `Features/ConfirmDialog` (logout, a failing action, undismissable, the `CONTRACTS_MISMATCH`-while-open
    case).
- **Every form dialog is a `FormDialog`** (`components/form-dialog`); never re-implement
  click-outside or confirm handling per dialog. The form inside calls
  `useFormDialog(isDirty, isBusy)` and closes through `requestClose()`. While dirty, click-outside
  does nothing, the X, Escape and Cancel ask "Discard unsaved changes?", and reloading or leaving
  the site gets the browser's own `beforeunload` prompt; while busy nothing closes it.
- Settings (`dialogs/SettingsDialog.vue`) is a `FormDialog` with `account/ProfileForm.vue`: the
  name, saved by `authStore.updateProfile` (`PATCH /me`); on success the dialog closes.
- **A confirm button never auto-closes:** use a plain `Button`, not `AlertDialogAction`; reka's
  action closes on click and races the caller's own close (`ConfirmDialog.vue`).
- Example: `Patterns/FormDialog` story (`components/form-dialog/story/`).

Not ported yet: `DialogForm` and `DeleteDialog` (need an `Alert` component), route-navigation
blocking while a form is dirty (`useNavigationBlock`; no routed forms yet).
