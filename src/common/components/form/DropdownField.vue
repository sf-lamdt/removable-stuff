<script setup lang="ts">
/**
 * DropdownField — P-08-01, Field Type #3 (dropdown)
 *
 * Single-selection dropdown field.
 */

import FormFieldWrapper from './FormFieldWrapper.vue'
import type { DropdownOption } from '@/common/modules/form-entry/entities/entities'

interface Props {
  fieldId: string
  modelValue: string | number | boolean | null
  label: string
  items: DropdownOption[]
  required?: boolean
  hint?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  clearable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  placeholder: '',
  disabled: false,
  error: '',
  isAutoFilled: false,
  clearable: true
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | boolean | null): void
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
    <v-select
      :id="fieldId"
      :model-value="modelValue"
      :items="items"
      :disabled="disabled"
      :error="!!error"
      :placeholder="placeholder"
      :clearable="clearable"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      @update:model-value="(v) => emit('update:modelValue', v)"
      @blur="emit('blur')"
      @focus="emit('focus')"
    />
  </FormFieldWrapper>
</template>
