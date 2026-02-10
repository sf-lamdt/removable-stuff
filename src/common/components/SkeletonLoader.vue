<template>
  <div class="skeleton-loader" :class="sizeClass">
    <!-- Table Skeleton -->
    <div v-if="type === 'table'" class="skeleton-loader__table">
      <div v-for="row in rows" :key="row" class="skeleton-loader__table-row">
        <div
          v-for="col in columns"
          :key="col"
          class="skeleton-loader__table-cell"
          :style="{ width: columnWidths[col - 1] || 'auto' }"
        >
          <div class="skeleton-loader__shimmer" />
        </div>
      </div>
    </div>

    <!-- Card Skeleton -->
    <div v-else-if="type === 'card'" class="skeleton-loader__card">
      <div class="skeleton-loader__card-header">
        <div class="skeleton-loader__shimmer skeleton-loader__shimmer--title" />
        <div class="skeleton-loader__shimmer skeleton-loader__shimmer--subtitle" />
      </div>
      <div class="skeleton-loader__card-body">
        <div
          v-for="line in lines"
          :key="line"
          class="skeleton-loader__shimmer skeleton-loader__shimmer--line"
        />
      </div>
    </div>

    <!-- List Skeleton -->
    <div v-else-if="type === 'list'" class="skeleton-loader__list">
      <div v-for="item in items" :key="item" class="skeleton-loader__list-item">
        <div v-if="avatar" class="skeleton-loader__shimmer skeleton-loader__shimmer--avatar" />
        <div class="skeleton-loader__list-content">
          <div class="skeleton-loader__shimmer skeleton-loader__shimmer--text" />
          <div class="skeleton-loader__shimmer skeleton-loader__shimmer--text-small" />
        </div>
      </div>
    </div>

    <!-- Custom Skeleton -->
    <div v-else-if="type === 'custom'" class="skeleton-loader__custom">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * UX-003: Skeleton Loader Component
 * Displays skeleton loading state for data tables, cards, and lists
 */

export interface SkeletonLoaderProps {
  /** Type of skeleton */
  type?: 'table' | 'card' | 'list' | 'custom'
  /** Number of rows (for table) */
  rows?: number
  /** Number of columns (for table) */
  columns?: number
  /** Column widths (for table) */
  columnWidths?: string[]
  /** Number of lines (for card) */
  lines?: number
  /** Number of items (for list) */
  items?: number
  /** Show avatar (for list) */
  avatar?: boolean
  /** Size variant */
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<SkeletonLoaderProps>(), {
  type: 'table',
  rows: 5,
  columns: 4,
  columnWidths: () => [],
  lines: 3,
  items: 5,
  avatar: false,
  size: 'medium'
})

const sizeClass = computed(() => `skeleton-loader--${props.size}`)
</script>

<style scoped lang="scss">
@use '@/assets/common/skeleton-loader.scss';
</style>
