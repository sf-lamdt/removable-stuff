<script setup lang="ts">
/**
 * TextareaField — P-08-01, Field Type #2 (textarea)
 *
 * Multi-line text field with optional character counter and validation.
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
  rows?: number
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  showCharCount?: boolean
  autoConvertWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  placeholder: '',
  rows: 4,
  maxLength: undefined,
  disabled: false,
  error: '',
  isAutoFilled: false,
  showCharCount: true,
  autoConvertWidth: true
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
  (e: 'focus'): void
  (e: 'input', value: string): void
}>()

function handleInput(e: Event): void {
  const target = e.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
  emit('input', target.value)
}

function handleBlur(): void {
  emit('blur')
}

function handleFocus(): void {
  emit('focus')
}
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
    <v-textarea
      :id="fieldId"
      :model-value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxLength"
      :rows="rows"
      :disabled="disabled"
      :error="!!error"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      :counter="showCharCount && maxLength ? maxLength : undefined"
      auto-grow
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    />
  </FormFieldWrapper>
</template>
