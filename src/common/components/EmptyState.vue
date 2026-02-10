<template>
  <div class="empty-state" :class="sizeClass">
    <!-- Icon -->
    <div class="empty-state__icon-wrapper">
      <v-icon :icon="icon" :size="iconSize" :color="iconColor" class="empty-state__icon" />
    </div>

    <!-- Title (optional) -->
    <h3 v-if="title" class="empty-state__title">
      {{ title }}
    </h3>

    <!-- Message -->
    <p class="empty-state__message">
      {{ message }}
    </p>

    <!-- Description (optional) -->
    <p v-if="description" class="empty-state__description">
      {{ description }}
    </p>

    <!-- Action Button (optional) -->
    <div v-if="actionText" class="empty-state__action">
      <v-btn
        :color="actionColor"
        :variant="actionVariant"
        class="rounded-button"
        @click="handleAction"
      >
        <v-icon v-if="actionIcon" :icon="actionIcon" start />
        {{ actionText }}
      </v-btn>
    </div>

    <!-- Custom slot for additional content -->
    <div v-if="$slots.default" class="empty-state__custom">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * UX-002: Empty State Component
 * Displays a friendly message when no data is available
 */

export interface EmptyStateProps {
  /** Icon to display (Material Design Icons) */
  icon?: string
  /** Icon color (Vuetify color name) */
  iconColor?: string
  /** Optional title above message */
  title?: string
  /** Main message to display */
  message: string
  /** Optional description below message */
  description?: string
  /** Optional action button text */
  actionText?: string
  /** Optional action button icon */
  actionIcon?: string
  /** Action button color */
  actionColor?: string
  /** Action button variant */
  actionVariant?: 'flat' | 'outlined' | 'text' | 'elevated' | 'tonal' | 'plain'
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<EmptyStateProps>(), {
  icon: 'mdi-inbox-outline',
  iconColor: 'grey-lighten-1',
  actionColor: 'primary',
  actionVariant: 'flat',
  size: 'medium'
})

const emit = defineEmits<{
  action: []
}>()

// Computed size classes
const sizeClass = computed(() => `empty-state--${props.size}`)

// Computed icon size based on component size
const iconSize = computed(() => {
  switch (props.size) {
    case 'small':
      return 48
    case 'large':
      return 96
    default:
      return 64
  }
})

const handleAction = () => {
  emit('action')
}
</script>

<style scoped lang="scss">
@use '@/assets/common/empty-state.scss';
</style>
