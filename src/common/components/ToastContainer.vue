<template>
  <div class="toast-container">
    <v-snackbar
      v-for="toast in toasts"
      :key="toast.id"
      v-model="toast.visible"
      :color="getColor(toast.type)"
      :timeout="-1"
      :location="location"
      :multi-line="!!toast.description"
      class="toast-snackbar"
    >
      <div class="toast-content">
        <!-- Icon -->
        <v-icon :icon="getIcon(toast.type)" class="toast-icon" />

        <!-- Message -->
        <div class="toast-message">
          <div class="toast-title">{{ toast.message }}</div>
          <div v-if="toast.description" class="toast-description">
            {{ toast.description }}
          </div>
        </div>

        <!-- Close button -->
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          class="toast-close"
          @click="hideToast(toast.id)"
        />
      </div>
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useToast } from '@/common/composables/useToast'
import { useAppDisplay } from '../composables/useDisplay'

/**
 * UX-004: Toast Container Component
 * Global toast notification display
 */

const { toasts, hideToast } = useToast()
const { mobile, xs } = useAppDisplay()

// Responsive location
const location = computed(() => {
  if (xs.value) return 'top'
  return 'top right'
})

const getColor = (type: string) => {
  switch (type) {
    case 'success':
      return 'success'
    case 'error':
      return 'error'
    case 'warning':
      return 'warning'
    case 'info':
      return 'info'
    default:
      return 'info'
  }
}

const getIcon = (type: string) => {
  switch (type) {
    case 'success':
      return 'mdi-check-circle'
    case 'error':
      return 'mdi-alert-circle'
    case 'warning':
      return 'mdi-alert'
    case 'info':
      return 'mdi-information'
    default:
      return 'mdi-information'
  }
}
</script>

<style scoped lang="scss">
@use '@/assets/common/toast-container.scss';
</style>
