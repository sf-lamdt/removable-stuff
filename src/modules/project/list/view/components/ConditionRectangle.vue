<script setup lang="ts">
/**
 * ConditionRectangle.vue
 * Draggable condition card for AND/OR builder
 */
import { computed } from 'vue'
import type { SearchCondition } from '../../entities/search.entities'

interface Props {
  condition: SearchCondition
  draggable?: boolean
}

interface Emits {
  (e: 'remove'): void
  (e: 'dragstart', event: DragEvent): void
  (e: 'dragend', event: DragEvent): void
}

const props = withDefaults(defineProps<Props>(), {
  draggable: true
})

const emit = defineEmits<Emits>()

// Format value for display
const formattedValue = computed(() => {
  const { value, operator } = props.condition

  if (!value) return ''

  if (Array.isArray(value)) {
    if (operator === 'BETWEEN') {
      return `${value[0]} ~ ${value[1]}`
    }
    return value.join(', ')
  }

  return String(value)
})

// Get icon for property
const propertyIcon = computed(() => {
  const iconMap: Record<string, string> = {
    projectCode: 'mdi-identifier',
    projectName: 'mdi-text',
    customer: 'mdi-domain',
    status: 'mdi-flag',
    startDate: 'mdi-calendar-start',
    endDate: 'mdi-calendar-end',
    submittedDate: 'mdi-calendar-check',
    constructionManager: 'mdi-account-hard-hat',
    cpic: 'mdi-account',
    department: 'mdi-office-building'
  }

  return iconMap[props.condition.property] || 'mdi-filter'
})

const handleDragStart = (event: DragEvent) => {
  if (!props.draggable) return

  event.dataTransfer!.effectAllowed = 'move'
  event.dataTransfer!.setData('application/json', JSON.stringify(props.condition))

  // Add dragging class
  const target = event.target as HTMLElement
  target.classList.add('dragging')

  emit('dragstart', event)
}

const handleDragEnd = (event: DragEvent) => {
  const target = event.target as HTMLElement
  target.classList.remove('dragging')

  emit('dragend', event)
}
</script>

<template>
  <div
    class="condition-rectangle"
    :draggable="draggable"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <!-- Drag Handle -->
    <v-icon v-if="draggable" class="drag-handle" size="small">mdi-drag</v-icon>

    <!-- Property Icon -->
    <v-icon :icon="propertyIcon" size="small" class="property-icon"></v-icon>

    <!-- Content -->
    <div class="condition-content">
      <div class="property-name">{{ condition.label }}</div>
      <div class="property-value">{{ formattedValue }}</div>
    </div>

    <!-- Remove Button -->
    <v-btn icon size="x-small" variant="text" @click.stop="$emit('remove')" class="remove-btn">
      <v-icon size="small">mdi-close</v-icon>
    </v-btn>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/condition-rectangle.scss';
</style>
