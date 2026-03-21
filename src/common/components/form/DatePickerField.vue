<script setup lang="ts">
/**
 * DatePickerField — P-08-01, Field Type #5 (date_picker)
 *
 * Date selection field with YYYY-MM-DD format enforcement.
 */

import FormFieldWrapper from './FormFieldWrapper.vue'

interface Props {
  fieldId: string
  modelValue: string
  label: string
  required?: boolean
  hint?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  minDate?: string
  maxDate?: string
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  disabled: false,
  error: '',
  isAutoFilled: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
  (e: 'focus'): void
}>()
</script>

<template>
  <FormFieldWrapper
    :field-id="fieldId"
    :label="label"
    :required="required"
    :error="error"
    :hint="hint"
    :disabled="disabled"
    :is-auto-filled="isAutoFilled"
  >
    <v-text-field
      :id="fieldId"
      :model-value="modelValue"
      :disabled="disabled"
      :error="!!error"
      type="date"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      :min="minDate"
      :max="maxDate"
      @update:model-value="(v) => emit('update:modelValue', v ?? '')"
      @blur="emit('blur')"
      @focus="emit('focus')"
    />
  </FormFieldWrapper>
</template>
