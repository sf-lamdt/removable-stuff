<script setup lang="ts">
/**
 * NumberInputField — P-08-01, Field Type #6 (number_input)
 *
 * Numeric input with optional ¥ prefix for monetary fields.
 * Non-numeric characters are rejected (ACT-01.05).
 */

import { computed } from 'vue'
import FormFieldWrapper from './FormFieldWrapper.vue'

interface Props {
  fieldId: string
  modelValue: number | string | null
  label: string
  required?: boolean
  hint?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  min?: number
  max?: number
  currencyPrefix?: boolean
  decimals?: number
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  placeholder: '0',
  disabled: false,
  error: '',
  isAutoFilled: false,
  currencyPrefix: false,
  decimals: 0
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void
  (e: 'blur'): void
  (e: 'focus'): void
}>()

// Format display value with currency prefix and thousand separators
const displayValue = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined || props.modelValue === '') {
    return null
  }
  const num = Number(props.modelValue)
  if (isNaN(num)) return null
  return num
})

// For monetary fields: show ¥ prefix
const prefixText = computed(() => {
  if (props.currencyPrefix) {
    return '¥'
  }
  return undefined
})

function handleUpdate(value: number | string | null): void {
  if (value === null || value === undefined || value === '') {
    emit('update:modelValue', null)
    return
  }
  const num = Number(value)
  if (!isNaN(num)) {
    emit('update:modelValue', num)
  }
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
    <v-text-field
      :id="fieldId"
      :model-value="displayValue"
      :disabled="disabled"
      :error="!!error"
      :placeholder="placeholder"
      :min="min"
      :max="max"
      type="number"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      :prefix="prefixText"
      @update:model-value="handleUpdate"
      @blur="emit('blur')"
      @focus="emit('focus')"
    />
  </FormFieldWrapper>
</template>
