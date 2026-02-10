<script setup lang="ts">
/**
 * ConditionBuilderCard.vue
 * Main container for AND/OR drag-drop condition builder
 */
import { ref, computed } from 'vue'
import type { SearchCondition } from '../../entities/search.entities'
import { buildSearchLogicFormula } from '../../entities/search.entities'
import DropZone from './DropZone.vue'

interface Props {
  conditions: SearchCondition[]
  mode?: 'simple' | 'advanced'
  hideHeader?: boolean // Hide header when wrapped in parent collapsible
}

interface Emits {
  (e: 'update:conditions', conditions: SearchCondition[]): void
  (e: 'update:mode', mode: 'simple' | 'advanced'): void
  (e: 'search'): void
  (e: 'clear'): void
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'advanced',
  hideHeader: false
})

const emit = defineEmits<Emits>()

// Collapsible state (default: collapsed)
const isExpanded = ref(false)

// Toggle expand/collapse
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

// Separate conditions by zone
const andConditions = computed(() => {
  return props.conditions.filter((c) => c.zone === 'and')
})

const orConditions = computed(() => {
  return props.conditions.filter((c) => c.zone === 'or')
})

// Search logic formula
const searchLogicFormula = computed(() => {
  return buildSearchLogicFormula(props.conditions)
})

// Handle drop event
const handleDrop = (condition: SearchCondition) => {
  // Find existing condition with same property
  const existingIndex = props.conditions.findIndex((c) => c.id === condition.id)

  if (existingIndex >= 0) {
    // Update existing condition's zone
    const updated = [...props.conditions]
    updated[existingIndex] = { ...condition }
    emit('update:conditions', updated)
  } else {
    // Add new condition
    emit('update:conditions', [...props.conditions, condition])
  }
}

// Handle remove event
const handleRemove = (conditionId: string) => {
  const updated = props.conditions.filter((c) => c.id !== conditionId)
  emit('update:conditions', updated)
}
</script>

<template>
  <div class="condition-builder-card">
    <!-- With Header (standalone mode) -->
    <v-card v-if="!hideHeader" elevation="2">
      <v-card-title
        class="d-flex justify-space-between align-center bg-grey-lighten-4 pa-4 cursor-pointer"
        @click="toggleExpand"
      >
        <div class="d-flex align-center">
          <v-icon :icon="isExpanded ? 'mdi-chevron-up' : 'mdi-chevron-down'" class="mr-2"></v-icon>
          <span>詳細条件ビルダー (AND/OR)</span>
        </div>
        <div class="d-flex gap-2">
          <v-btn
            v-if="isExpanded"
            color="grey"
            variant="text"
            size="small"
            @click.stop="isExpanded = false"
            class="text-none"
          >
            収納
          </v-btn>
        </div>
      </v-card-title>

      <v-expand-transition>
        <div v-if="isExpanded">
          <v-card-text class="pa-4">
            <!-- Drop Zones -->
            <v-row class="drop-zones-row">
              <v-col cols="12" md="6" class="drop-zone-col">
                <DropZone
                  type="and"
                  :conditions="andConditions"
                  title="【AND条件】"
                  subtitle="すべての条件に一致"
                  @drop="handleDrop"
                  @remove="handleRemove"
                />
              </v-col>
              <v-col cols="12" md="6" class="drop-zone-col">
                <DropZone
                  type="or"
                  :conditions="orConditions"
                  title="【OR条件】"
                  subtitle="いずれかの条件に一致"
                  @drop="handleDrop"
                  @remove="handleRemove"
                />
              </v-col>
            </v-row>

            <!-- Search Logic Display -->
            <v-card variant="outlined" class="mt-4 pa-3">
              <div class="d-flex align-items-center">
                <v-icon icon="mdi-function" size="small" class="mr-2 text-grey"></v-icon>
                <span class="text-caption text-grey mr-2">検索ロジック:</span>
                <code class="search-logic-formula">{{ searchLogicFormula }}</code>
              </div>
            </v-card>
          </v-card-text>
        </div>
      </v-expand-transition>
    </v-card>

    <!-- Without Header (wrapped in parent collapsible) -->
    <div v-else class="pa-4">
      <!-- Drop Zones -->
      <v-row class="drop-zones-row">
        <v-col cols="12" md="6" class="drop-zone-col">
          <DropZone
            type="and"
            :conditions="andConditions"
            title="【AND条件】"
            subtitle="すべての条件に一致"
            @drop="handleDrop"
            @remove="handleRemove"
          />
        </v-col>
        <v-col cols="12" md="6" class="drop-zone-col">
          <DropZone
            type="or"
            :conditions="orConditions"
            title="【OR条件】"
            subtitle="いずれかの条件に一致"
            @drop="handleDrop"
            @remove="handleRemove"
          />
        </v-col>
      </v-row>

      <!-- Search Logic Display -->
      <v-card variant="outlined" class="mt-4 pa-3">
        <div class="d-flex align-items-center">
          <v-icon icon="mdi-function" size="small" class="mr-2 text-grey"></v-icon>
          <span class="text-caption text-grey mr-2">検索ロジック:</span>
          <code class="search-logic-formula">{{ searchLogicFormula }}</code>
        </div>
      </v-card>
    </div>
  </div>
</template>
<style scoped lang="scss">
@use '@/assets/project/condition-builder-card.scss';
</style>
