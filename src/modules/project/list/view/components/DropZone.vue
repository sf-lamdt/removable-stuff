<script setup lang="ts">
/**
 * DropZone.vue
 * Drop target for AND/OR condition areas
 */
import { ref } from 'vue'
import type { SearchCondition, SearchZone } from '../../entities/search.entities'
import ConditionRectangle from './ConditionRectangle.vue'

interface Props {
  type: SearchZone
  conditions: SearchCondition[]
  title: string
  subtitle: string
}

interface Emits {
  (e: 'drop', condition: SearchCondition): void
  (e: 'remove', conditionId: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isDragOver = ref(false)

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  event.dataTransfer!.dropEffect = 'move'
  isDragOver.value = true
}

const handleDragLeave = (event: DragEvent) => {
  // Only set to false if leaving the drop zone itself, not child elements
  const target = event.currentTarget as HTMLElement
  const relatedTarget = event.relatedTarget as HTMLElement

  if (!target.contains(relatedTarget)) {
    isDragOver.value = false
  }
}

const handleDrop = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = false

  try {
    const data = event.dataTransfer!.getData('application/json')
    const condition = JSON.parse(data) as SearchCondition

    // Update zone
    condition.zone = props.type

    emit('drop', condition)
  } catch (error) {
    console.error('Failed to parse dropped data:', error)
  }
}

const handleRemove = (conditionId: string) => {
  emit('remove', conditionId)
}
</script>

<template>
  <div
    class="drop-zone"
    :class="{ 'drag-over': isDragOver, [`zone-${type}`]: true }"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <!-- Zone Header -->
    <div class="zone-header">
      <v-icon
        :icon="type === 'and' ? 'mdi-set-all' : 'mdi-set-union'"
        size="small"
        class="mr-2"
      ></v-icon>
      <span class="zone-title">{{ title }}</span>
    </div>
    <div class="zone-subtitle">{{ subtitle }}</div>

    <!-- Conditions Grid -->
    <div v-if="conditions.length > 0" class="conditions-grid">
      <ConditionRectangle
        v-for="condition in conditions"
        :key="condition.id"
        :condition="condition"
        @remove="handleRemove(condition.id)"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="empty-state">
      <v-icon icon="mdi-drag" size="large" class="mb-2" color="grey-lighten-1"></v-icon>
      <div class="text-caption text-grey">条件をドラッグ&ドロップ</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/drop-zone.scss';
</style>
