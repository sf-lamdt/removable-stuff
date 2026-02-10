<template>
  <div class="progress-loader" :class="sizeClass">
    <!-- Title -->
    <p v-if="title" class="progress-loader__title">
      {{ title }}
    </p>

    <!-- Progress Bar -->
    <div class="progress-loader__bar-wrapper">
      <v-progress-linear
        :model-value="progress"
        :color="color"
        :height="barHeight"
        :rounded="rounded"
        :striped="striped"
        :indeterminate="indeterminate"
      >
        <template v-if="showPercentage && !indeterminate">
          <strong>{{ Math.round(progress) }}%</strong>
        </template>
      </v-progress-linear>
    </div>

    <!-- Message -->
    <p v-if="message" class="progress-loader__message">
      {{ message }}
    </p>

    <!-- Status (e.g., "3/10 files uploaded") -->
    <p v-if="status" class="progress-loader__status">
      {{ status }}
    </p>

    <!-- Custom slot -->
    <div v-if="$slots.default" class="progress-loader__custom">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * UX-003: Progress Loader Component
 * Displays progress bar for file uploads and long-running operations
 */

export interface ProgressLoaderProps {
  /** Progress value (0-100) */
  progress?: number
  /** Optional title */
  title?: string
  /** Optional message */
  message?: string
  /** Optional status text */
  status?: string
  /** Progress bar color */
  color?: string
  /** Show percentage inside bar */
  showPercentage?: boolean
  /** Indeterminate mode */
  indeterminate?: boolean
  /** Rounded corners */
  rounded?: boolean
  /** Striped pattern */
  striped?: boolean
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<ProgressLoaderProps>(), {
  progress: 0,
  color: 'primary',
  showPercentage: true,
  indeterminate: false,
  rounded: true,
  striped: false,
  size: 'medium'
})

const sizeClass = computed(() => `progress-loader--${props.size}`)

const barHeight = computed(() => {
  switch (props.size) {
    case 'small':
      return 6
    case 'large':
      return 12
    default:
      return 8
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/common/progress-loader.scss';
</style>
