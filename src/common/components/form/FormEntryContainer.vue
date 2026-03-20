<script setup lang="ts">
/**
 * FormEntryContainer — P-08-01
 *
 * Main form container that wraps all form fields and manages
 * the overall form lifecycle: validation, submission, unsaved changes.
 *
 * Coordinates between:
 * - Individual field components (L3 presentational)
 * - useFormEntryController (L2 controller)
 * - ConfirmationDialog for unsaved changes (DL-08-01)
 */

import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'
import type {
  FormFieldConfig
} from '@/common/modules/form-entry/entities/entities'

interface Props {
  /** Field configurations for the form */
  fields: FormFieldConfig[]
  /** Initial field values */
  initialValues?: Record<string, unknown>
  /** Whether the form is currently submitting */
  isSubmitting?: boolean
  /** Submit error message */
  submitError?: string | null
  /** Whether to show unsaved changes dialog */
  showUnsavedDialog?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialValues: () => ({}),
  isSubmitting: false,
  submitError: null,
  showUnsavedDialog: false
})

const emit = defineEmits<{
  (e: 'submit', values: Record<string, unknown>): void
  (e: 'save-draft', values: Record<string, unknown>): void
  (e: 'unsaved-discard'): void
  (e: 'unsaved-cancel'): void
  (e: 'unsaved-save'): void
  (e: 'update:showUnsavedDialog', value: boolean): void
}>()

// Expose slot for form fields
</script>

<template>
  <form class="form-entry-container" novalidate @submit.prevent>
    <!-- Form fields slot -->
    <slot />

    <!-- Form-level error message -->
    <div v-if="submitError" class="form-entry-error">
      <v-alert type="error" variant="tonal" density="compact" class="mb-4">
        {{ submitError }}
      </v-alert>
    </div>

    <!-- Submit loading overlay -->
    <v-overlay
      v-if="isSubmitting"
      :model-value="isSubmitting"
      contained
      class="align-center justify-center"
    >
      <v-progress-circular indeterminate color="primary" />
    </v-overlay>
  </form>

  <!-- Unsaved Changes Dialog (DL-08-01 Variant B) -->
  <ConfirmationDialog
    :model-value="showUnsavedDialog"
    variant="unsaved-changes"
    @update:model-value="(v) => emit('update:showUnsavedDialog', v)"
    @save-draft="emit('unsaved-save')"
    @discard="emit('unsaved-discard')"
    @cancel="emit('unsaved-cancel')"
  />
</template>

<style scoped lang="scss">
.form-entry-container {
  position: relative;
}

.form-entry-error {
  margin-top: 8px;
}
</style>
