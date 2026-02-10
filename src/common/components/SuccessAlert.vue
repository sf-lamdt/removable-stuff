<template>
  <v-alert
    v-model="isVisible"
    type="success"
    :variant="variant"
    :closable="closable"
    :prominent="prominent"
    class="success-alert"
    :class="sizeClass"
  >
    <!-- Icon -->
    <template v-if="showIcon" #prepend>
      <v-icon :icon="icon" />
    </template>

    <!-- Title -->
    <div v-if="title" class="success-alert__title">
      {{ title }}
    </div>

    <!-- Message -->
    <div class="success-alert__message">
      {{ message }}
    </div>

    <!-- Description -->
    <div v-if="description" class="success-alert__description">
      {{ description }}
    </div>

    <!-- Action button -->
    <template v-if="actionText" #append>
      <v-btn :size="buttonSize" variant="text" @click="handleAction">
        {{ actionText }}
      </v-btn>
    </template>

    <!-- Custom slot -->
    <div v-if="$slots.default" class="success-alert__custom">
      <slot />
    </div>
  </v-alert>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

/**
 * UX-004: Success Alert Component
 * Displays success messages after operations complete
 */

export interface SuccessAlertProps {
  /** Success message */
  message: string
  /** Optional title */
  title?: string
  /** Optional description */
  description?: string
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
  /** Custom action button text */
  actionText?: string
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
  /** Auto-hide after duration (ms) */
  timeout?: number
  /** Initial visibility */
  modelValue?: boolean
}

const props = withDefaults(defineProps<SuccessAlertProps>(), {
  variant: 'tonal',
  closable: true,
  prominent: false,
  showIcon: true,
  size: 'medium',
  timeout: 3000,
  modelValue: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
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

const sizeClass = computed(() => `success-alert--${props.size}`)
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
  return props.customIcon || 'mdi-check-circle'
})

const handleAction = () => {
  emit('action')
}
</script>

<style scoped lang="scss">
@use '@/assets/common/success-alert.scss';
</style>
