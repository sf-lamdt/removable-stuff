<template>
  <v-alert
    v-model="isVisible"
    :type="type"
    :variant="variant"
    :closable="closable"
    :prominent="prominent"
    :border="border"
    class="inline-alert"
    :class="sizeClass"
  >
    <!-- Icon -->
    <template v-if="showIcon" #prepend>
      <v-icon :icon="icon" />
    </template>

    <!-- Message -->
    <div class="inline-alert__message">
      {{ message }}
    </div>

    <!-- Items list -->
    <ul v-if="items && items.length > 0" class="inline-alert__items">
      <li v-for="(item, index) in items" :key="index">{{ item }}</li>
    </ul>

    <!-- Custom slot -->
    <div v-if="$slots.default" class="inline-alert__custom">
      <slot />
    </div>
  </v-alert>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

/**
 * UX-004: Inline Alert Component
 * Displays inline alerts within page content
 */

export interface InlineAlertProps {
  /** Alert message */
  message: string
  /** Alert type */
  type?: 'info' | 'warning' | 'error' | 'success'
  /** Alert variant */
  variant?: 'flat' | 'outlined' | 'tonal' | 'elevated'
  /** Show close button */
  closable?: boolean
  /** Prominent style */
  prominent?: boolean
  /** Show icon */
  showIcon?: boolean
  /** Custom icon */
  customIcon?: string
  /** Border position */
  border?: 'top' | 'bottom' | 'start' | 'end' | boolean
  /** List items */
  items?: string[]
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
  /** Initial visibility */
  modelValue?: boolean
}

const props = withDefaults(defineProps<InlineAlertProps>(), {
  type: 'info',
  variant: 'tonal',
  closable: false,
  prominent: false,
  showIcon: true,
  border: 'start',
  size: 'medium',
  modelValue: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

const isVisible = ref(props.modelValue)

// Watch for prop changes
watch(
  () => props.modelValue,
  (newVal) => {
    isVisible.value = newVal
  }
)

// Watch for visibility changes
watch(isVisible, (newVal) => {
  emit('update:modelValue', newVal)
  if (!newVal) {
    emit('close')
  }
})

const sizeClass = computed(() => `inline-alert--${props.size}`)

const icon = computed(() => {
  if (props.customIcon) return props.customIcon
  switch (props.type) {
    case 'info':
      return 'mdi-information'
    case 'warning':
      return 'mdi-alert'
    case 'error':
      return 'mdi-alert-circle'
    case 'success':
      return 'mdi-check-circle'
    default:
      return 'mdi-information'
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/common/inline-alert.scss';
</style>
