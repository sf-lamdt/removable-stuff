<script setup lang="ts">
/**
 * FormFieldWrapper — P-08-01
 *
 * Common wrapper for all form field types.
 * Renders: Label + Required asterisk + Input slot + Error message + Help text
 *
 * Element IDs follow SDD §2.2 pattern: {field_id}_label, {field_id}_error, {field_id}_hint
 */

interface Props {
  fieldId: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  disabled?: boolean
  isAutoFilled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  error: '',
  hint: '',
  disabled: false,
  isAutoFilled: false
})
</script>

<template>
  <div
    :id="fieldId"
    class="form-field-wrapper"
    :class="{
      'form-field-wrapper--error': !!error,
      'form-field-wrapper--disabled': disabled,
      'form-field-wrapper--autofilled': isAutoFilled
    }"
  >
    <!-- Label -->
    <label :for="fieldId" class="form-field-label">
      {{ label }}
      <span v-if="required" class="form-field-required">*</span>
    </label>

    <!-- Input slot -->
    <div class="form-field-content">
      <slot />
    </div>

    <!-- Error message -->
    <div v-if="error" :id="`${fieldId}_error`" class="form-field-error" role="alert">
      {{ error }}
    </div>

    <!-- Help text / Hint -->
    <div v-if="hint" :id="`${fieldId}_hint`" class="form-field-hint">
      <v-icon size="x-small" class="mr-1">mdi-information-outline</v-icon>
      {{ hint }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.form-field-wrapper {
  margin-bottom: 16px;

  &--error {
    :deep(.v-field) {
      border-color: rgb(var(--v-theme-error));
    }
  }

  &--disabled {
    opacity: 0.6;
  }

  &--autofilled {
    :deep(.v-field) {
      background-color: rgb(var(--v-theme-surface)) / 50%;
    }
  }
}

.form-field-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--v-theme-on-surface));
  margin-bottom: 6px;
}

.form-field-required {
  color: rgb(var(--v-theme-error));
  margin-left: 2px;
  font-weight: 700;
}

.form-field-content {
  // Inputs occupy full width
}

.form-field-error {
  font-size: 0.75rem;
  color: rgb(var(--v-theme-error));
  margin-top: 4px;
  display: flex;
  align-items: center;
}

.form-field-hint {
  font-size: 0.75rem;
  color: rgb(var(--v-theme.on-surface-variant));
  margin-top: 4px;
  display: flex;
  align-items: center;
}
</style>
