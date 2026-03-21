<script setup lang="ts">
/**
 * CheckboxField — P-08-01, Field Type #8 (checkbox)
 *
 * Boolean toggle checkbox field.
 */

import FormFieldWrapper from './FormFieldWrapper.vue'

interface Props {
  fieldId: string
  modelValue: boolean
  label: string
  required?: boolean
  hint?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  disabled: false,
  error: '',
  isAutoFilled: false,
  color: 'primary'
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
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
    <v-checkbox
      :id="fieldId"
      :model-value="modelValue"
      :disabled="disabled"
      :color="color"
      hide-details
      density="comfortable"
      @update:model-value="(v) => emit('update:modelValue', Boolean(v))"
    />
  </FormFieldWrapper>
</template>
