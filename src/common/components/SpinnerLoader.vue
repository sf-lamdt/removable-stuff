<template>
  <div class="spinner-loader" :class="[sizeClass, variantClass]">
    <!-- Spinner Icon -->
    <div class="spinner-loader__spinner">
      <v-progress-circular :size="spinnerSize" :width="spinnerWidth" :color="color" indeterminate />
    </div>

    <!-- Message -->
    <p v-if="message" class="spinner-loader__message">
      {{ message }}
    </p>

    <!-- Description -->
    <p v-if="description" class="spinner-loader__description">
      {{ description }}
    </p>

    <!-- Custom slot -->
    <div v-if="$slots.default" class="spinner-loader__custom">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * UX-003: Spinner Loader Component
 * Displays a spinner with optional message for loading actions
 */

export interface SpinnerLoaderProps {
  /** Loading message */
  message?: string
  /** Optional description */
  description?: string
  /** Spinner color */
  color?: string
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
  /** Display variant */
  variant?: 'inline' | 'overlay' | 'fullscreen'
}

const props = withDefaults(defineProps<SpinnerLoaderProps>(), {
  message: '読み込み中...',
  color: 'primary',
  size: 'medium',
  variant: 'inline'
})

const sizeClass = computed(() => `spinner-loader--${props.size}`)
const variantClass = computed(() => `spinner-loader--${props.variant}`)

const spinnerSize = computed(() => {
  switch (props.size) {
    case 'small':
      return 32
    case 'large':
      return 64
    default:
      return 48
  }
})

const spinnerWidth = computed(() => {
  switch (props.size) {
    case 'small':
      return 3
    case 'large':
      return 5
    default:
      return 4
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/common/spinner-loader.scss';
</style>
