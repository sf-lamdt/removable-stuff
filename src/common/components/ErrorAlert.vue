<template>
  <v-alert
    v-model="isVisible"
    :type="alertType"
    :variant="variant"
    :closable="closable"
    :prominent="prominent"
    class="error-alert"
    :class="sizeClass"
  >
    <!-- Icon -->
    <template v-if="showIcon" #prepend>
      <v-icon :icon="icon" />
    </template>

    <!-- Title -->
    <div v-if="title" class="error-alert__title">
      {{ title }}
    </div>

    <!-- Message -->
    <div class="error-alert__message">
      {{ message }}
    </div>

    <!-- Description -->
    <div v-if="description" class="error-alert__description">
      {{ description }}
    </div>

    <!-- Action buttons -->
    <template v-if="actionText || retryable" #append>
      <div class="error-alert__actions">
        <v-btn v-if="retryable" :size="buttonSize" variant="text" @click="handleRetry">
          <v-icon start>mdi-refresh</v-icon>
          再読み込み
        </v-btn>
        <v-btn v-if="actionText" :size="buttonSize" variant="text" @click="handleAction">
          {{ actionText }}
        </v-btn>
      </div>
    </template>

    <!-- Custom slot -->
    <div v-if="$slots.default" class="error-alert__custom">
      <slot />
    </div>
  </v-alert>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

/**
 * UX-004: Error Alert Component
 * Displays page-level error messages with optional retry action
 */

export interface ErrorAlertProps {
  /** Error message */
  message: string
  /** Optional title */
  title?: string
  /** Optional description */
  description?: string
  /** Alert type */
  type?: 'error' | 'warning' | 'info'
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
  /** Show retry button */
  retryable?: boolean
  /** Custom action button text */
  actionText?: string
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
  /** Auto-hide after duration (ms) */
  timeout?: number
  /** Initial visibility */
  modelValue?: boolean
}

const props = withDefaults(defineProps<ErrorAlertProps>(), {
  type: 'error',
  variant: 'tonal',
  closable: true,
  prominent: false,
  showIcon: true,
  retryable: false,
  size: 'medium',
  timeout: 0,
  modelValue: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  retry: []
  action: []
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

// Auto-hide after timeout
if (props.timeout > 0) {
  setTimeout(() => {
    isVisible.value = false
  }, props.timeout)
}

const alertType = computed(() => props.type)
const sizeClass = computed(() => `error-alert--${props.size}`)
const buttonSize = computed(() => {
  switch (props.size) {
    case 'small':
      return 'small'
    case 'large':
      return 'large'
    default:
      return 'default'
  }
})

const icon = computed(() => {
  if (props.customIcon) return props.customIcon
  switch (props.type) {
    case 'error':
      return 'mdi-alert-circle'
    case 'warning':
      return 'mdi-alert'
    case 'info':
      return 'mdi-information'
    default:
      return 'mdi-alert-circle'
  }
})

const handleRetry = () => {
  emit('retry')
}

const handleAction = () => {
  emit('action')
}
</script>

<style scoped lang="scss">
@use '@/assets/common/error-alert.scss';
</style>
