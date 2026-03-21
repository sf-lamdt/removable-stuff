<script setup lang="ts">
/**
 * TextInputField — P-08-01, Field Type #1 (text_input)
 *
 * Standard text input field with validation, character width auto-conversion (FR38),
 * and optional auto-fill indicator.
 */

import FormFieldWrapper from './FormFieldWrapper.vue'

interface Props {
  fieldId: string
  modelValue: string
  label: string
  required?: boolean
  hint?: string
  placeholder?: string
  maxLength?: number
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  autoConvertWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  placeholder: '',
  maxLength: undefined,
  disabled: false,
  error: '',
  isAutoFilled: false,
  autoConvertWidth: true
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
  (e: 'input', value: string): void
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
      :placeholder="placeholder"
      :maxlength="maxLength"
      :disabled="disabled"
      :error="!!error"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      @update:model-value="(v: string) => emit('update:modelValue', v)"
      @input="(e: Event) => { const t = e.target as HTMLInputElement; emit('input', t.value) }"
      @blur="(e: FocusEvent) => emit('blur', e)"
      @focus="(e: FocusEvent) => emit('focus', e)"
    />
  </FormFieldWrapper>
</template>
