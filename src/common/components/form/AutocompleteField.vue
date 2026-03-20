<script setup lang="ts">
/**
 * AutocompleteField — P-08-01, Field Type #4 (autocomplete)
 *
 * Type-to-search field with suggestion dropdown (ACT-03).
 * Debounced search (300ms), max 10 suggestions.
 * "該当なし" shown when no results.
 */

import { computed } from 'vue'
import FormFieldWrapper from './FormFieldWrapper.vue'
import type { AutocompleteSuggestion } from '@/common/modules/form-entry/entities/entities'
import { FORM_VALIDATION_MESSAGES } from '@/common/modules/form-entry/consts/form-entry.constants'

interface Props {
  fieldId: string
  modelValue: string
  label: string
  suggestions: AutocompleteSuggestion[]
  required?: boolean
  hint?: string
  placeholder?: string
  disabled?: boolean
  error?: string
  isAutoFilled?: boolean
  isSearching?: boolean
  showSuggestions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  hint: '',
  placeholder: '',
  disabled: false,
  error: '',
  isAutoFilled: false,
  isSearching: false,
  showSuggestions: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'search', query: string): void
  (e: 'select', suggestion: AutocompleteSuggestion): void
  (e: 'clear'): void
  (e: 'blur'): void
  (e: 'focus'): void
}>()

const displayText = computed(() => {
  // Show the label of the selected value, or the raw modelValue
  return props.modelValue
})

const noResults = computed(() => {
  return props.showSuggestions && props.suggestions.length === 0 && !props.isSearching
})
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
    <v-autocomplete
      :id="fieldId"
      :model-value="modelValue"
      :items="suggestions"
      :disabled="disabled"
      :loading="isSearching"
      :error="!!error"
      :placeholder="placeholder"
      :custom-filter="() => true"
      density="comfortable"
      variant="outlined"
      hide-details="auto"
      no-data-text="検索してください..."
      return-object
      clearable
      @update:model-value="(v) => {
        if (v && typeof v === 'object' && 'value' in v) {
          emit('select', v as AutocompleteSuggestion)
        } else if (v === null) {
          emit('clear')
        } else {
          emit('update:modelValue', String(v))
        }
      }"
      @update:search-value="(v: string) => emit('search', v ?? '')"
      @blur="emit('blur')"
      @focus="emit('focus')"
    >
      <template #no-data>
        <div v-if="noResults" class="text-center pa-2 text-body-2 text-disabled">
          {{ FORM_VALIDATION_MESSAGES.NO_RESULTS }}
        </div>
      </template>
    </v-autocomplete>
  </FormFieldWrapper>
</template>
