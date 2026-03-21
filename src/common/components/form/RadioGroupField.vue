<script setup lang="ts">
/**
 * RadioGroupField — P-08-01, Field Type #7 (radio_group)
 *
 * Single-selection radio button group.
 */

import FormFieldWrapper from './FormFieldWrapper.vue'
import type { RadioOption } from '@/common/modules/form-entry/entities/entities'

interface Props {
  fieldId: string
  modelValue: string
  label: string
  items: RadioOption[]
  required?: boolean
  hint?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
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
    <v-radio-group
      :id="fieldId"
      :model-value="modelValue"
      :disabled="disabled"
      hide-details
      @update:model-value="(v) => emit('update:modelValue', String(v))"
    >
      <v-radio
        v-for="item in items"
        :key="String(item.value)"
        :label="item.title"
        :value="item.value"
        :disabled="item.disabled || disabled"
        density="comfortable"
      />
    </v-radio-group>
  </FormFieldWrapper>
</template>
