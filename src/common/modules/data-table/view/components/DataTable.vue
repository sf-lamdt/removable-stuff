<script setup lang="ts">
/**
 * P-08-06: Shared Data Table
 *
 * Reusable sortable, filterable, paginated data table with status badges
 * and action column. Used in 20+ screens.
 *
 * ACTs covered:
 * - ACT-01: Sort (column header click → emit sort event)
 * - ACT-02: Pagination (page/size change → emit events)
 * - ACT-03: Row click (emit row-click event for consumer navigation)
 * - ACT-04: Batch selection (checkboxes + select-all)
 * - ACT-05: Empty/loading/error states
 */

import { computed } from 'vue'
import type { TableRowItem, SortState } from '../../entities/entities'
import {
  PAGE_SIZE_OPTIONS,
  PAGINATION_LABELS,
  EMPTY_STATE_MESSAGES,
  LOADING_PLACEHOLDER_ROWS,
  STATUS_BADGE_COLORS,
  STATUS_BADGE_LABELS,
  SORT_ICONS
} from '../../consts/data-table.constants'

// ==================== Props ====================

export interface DataTableColumn {
  key: string
  title: string
  sortable?: boolean
  align?: 'start' | 'center' | 'end'
  width?: string | number
  /** Cell renderer hint */
  cellType?: 'text' | 'status-badge' | 'link' | 'action-buttons' | 'checkbox'
}

export interface Props {
  /** Column definitions */
  columns: DataTableColumn[]
  /** Row items */
  items: TableRowItem[]
  /** Loading state */
  loading?: boolean
  /** Error state */
  error?: boolean
  /** Pagination metadata */
  pagination: {
    totalItems: number
    totalPages: number
    currentPage: number
    pageSize: number
  }
  /** Show row selection checkboxes */
  showCheckboxes?: boolean
  /** Row click navigation enabled */
  rowClickEnabled?: boolean
  /** Selected row keys */
  selectedKeys?: string[]
  /** Current sort state */
  sort?: SortState | null
  /** Skeleton rows for loading */
  skeletonRows?: number
  /** Column widths for skeleton */
  skeletonColumnWidths?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: false,
  showCheckboxes: false,
  rowClickEnabled: false,
  selectedKeys: () => [],
  sort: null,
  skeletonRows: LOADING_PLACEHOLDER_ROWS,
  skeletonColumnWidths: () => []
})

// ==================== Emits ====================

const emit = defineEmits<{
  /** Sort: key of clicked sortable column */
  (e: 'sort', key: string): void
  /** Pagination: navigate to page */
  (e: 'update:page', page: number): void
  /** Page size change */
  (e: 'update:pageSize', size: number): void
  /** Row click */
  (e: 'click:row', item: TableRowItem): void
  /** Toggle single row selection */
  (e: 'toggle:selection', key: string): void
  /** Toggle select all */
  (e: 'toggle:select-all'): void
  /** Retry on error */
  (e: 'retry'): void
}>()

// ==================== Computed ====================

const totalCountLabel = computed(() => `${props.pagination.totalItems}件`)

const skeletonColumns = computed(() =>
  props.columns.map((col, i) => ({
    ...col,
    skeletonWidth: props.skeletonColumnWidths[i] || col.width || `${60 + ((i * 37) % 40)}%`
  }))
)

const allSelected = computed(() => {
  if (props.items.length === 0) return false
  return props.items.every((item) => props.selectedKeys.includes(item.id))
})

const someSelected = computed(() => {
  if (props.items.length === 0) return false
  const selected = props.items.filter((item) => props.selectedKeys.includes(item.id))
  return selected.length > 0 && selected.length < props.items.length
})

const showPagination = computed(() => props.pagination.totalItems > props.pagination.pageSize)

// ==================== Sort Helpers ====================

const getSortIcon = (key: string): string => {
  if (!props.sort || props.sort.key !== key) return SORT_ICONS.unsorted
  if (props.sort.order === 'asc') return SORT_ICONS.asc
  return SORT_ICONS.desc
}

// ==================== Pagination Computed ====================

const pageNumbers = computed(() => {
  const total = props.pagination.totalPages
  const current = props.pagination.currentPage
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: (number | string)[] = []
  if (current <= 4) {
    for (let i = 1; i <= 5; i++) pages.push(i)
    pages.push('...')
    pages.push(total)
  } else if (current >= total - 3) {
    pages.push(1)
    pages.push('...')
    for (let i = total - 4; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    pages.push('...')
    for (let i = current - 1; i <= current + 1; i++) pages.push(i)
    pages.push('...')
    pages.push(total)
  }
  return pages
})

// ==================== Cell Renderers ====================

const getStatusBadgeStyle = (status: string): Record<string, string> => {
  const colors = STATUS_BADGE_COLORS[status] ?? { color: '#6B7280', backgroundColor: '#F3F4F6' }
  return {
    color: colors.color,
    backgroundColor: colors.backgroundColor
  }
}

const getStatusLabel = (status: string): string => {
  return STATUS_BADGE_LABELS[status] ?? status
}

// ==================== Event Handlers ====================

const handleSort = (col: DataTableColumn) => {
  if (col.sortable) {
    emit('sort', col.key)
  }
}

const handlePageClick = (page: number | string) => {
  if (typeof page === 'number' && page !== props.pagination.currentPage) {
    emit('update:page', page)
  }
}

const handlePrevPage = () => {
  if (props.pagination.currentPage > 1) {
    emit('update:page', props.pagination.currentPage - 1)
  }
}

const handleNextPage = () => {
  if (props.pagination.currentPage < props.pagination.totalPages) {
    emit('update:page', props.pagination.currentPage + 1)
  }
}

const handlePageSizeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const size = parseInt(target.value, 10)
  emit('update:pageSize', size)
}

const handleRowClick = (item: TableRowItem) => {
  if (props.rowClickEnabled) {
    emit('click:row', item)
  }
}

const handleRowCheckbox = (item: TableRowItem) => {
  emit('toggle:selection', item.id)
}

const handleSelectAll = () => {
  emit('toggle:select-all')
}

const handleRetry = () => {
  emit('retry')
}

const getCellValue = (item: TableRowItem, key: string): string => {
  const value = item[key]
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}
</script>

<template>
  <div class="data-table-wrapper">
    <!-- ==================== Loading State ==================== -->
    <div v-if="loading" class="data-table-container">
      <table class="data-table">
        <thead class="data-table__header">
          <tr>
            <th v-if="showCheckboxes" class="data-table__th data-table__th--checkbox">
              <div class="data-table__skeleton-checkbox" />
            </th>
            <th
              v-for="col in skeletonColumns"
              :key="col.key"
              class="data-table__th"
              :class="`data-table__th--${col.align ?? 'start'}`"
              :style="{ width: col.width }"
            >
              <div class="data-table__skeleton-text" />
            </th>
          </tr>
        </thead>
        <tbody class="data-table__body">
          <tr v-for="row in skeletonRows" :key="`skeleton-${row}`" class="data-table__row data-table__row--skeleton">
            <td v-if="showCheckboxes" class="data-table__td data-table__td--center">
              <div class="data-table__skeleton-checkbox" />
            </td>
            <td
              v-for="col in skeletonColumns"
              :key="col.key"
              class="data-table__td"
              :class="`data-table__td--${col.align ?? 'start'}`"
            >
              <div
                class="data-table__skeleton-text"
                :style="{ width: col.skeletonWidth }"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ==================== Error State ==================== -->
    <div v-else-if="error" class="data-table-container">
      <div class="data-table__error-state">
        <v-icon icon="mdi-alert-circle-outline" size="48" color="error" class="mb-3" />
        <p class="data-table__error-message">{{ EMPTY_STATE_MESSAGES.loadingFailed }}</p>
        <v-btn color="primary" variant="outlined" class="mt-4" @click="handleRetry">
          {{ EMPTY_STATE_MESSAGES.retry }}
        </v-btn>
      </div>
    </div>

    <!-- ==================== Empty State ==================== -->
    <div v-else-if="items.length === 0" class="data-table-container">
      <div class="data-table__empty-state">
        <v-icon icon="mdi-table-off" size="48" color="grey-lighten-1" class="mb-3" />
        <p class="data-table__empty-message">{{ EMPTY_STATE_MESSAGES.noResults }}</p>
      </div>
    </div>

    <!-- ==================== Data Table ==================== -->
    <div v-else class="data-table-container">
      <!-- Count summary -->
      <div class="data-table__summary">
        {{ totalCountLabel }}
      </div>

      <table class="data-table">
        <!-- Header -->
        <thead class="data-table__header">
          <tr>
            <!-- Select All Checkbox -->
            <th v-if="showCheckboxes" class="data-table__th data-table__th--checkbox">
              <v-checkbox
                :model-value="allSelected"
                :indeterminate="someSelected"
                hide-details
                density="compact"
                @update:model-value="handleSelectAll"
              />
            </th>

            <!-- Column Headers -->
            <th
              v-for="col in columns"
              :key="col.key"
              class="data-table__th"
              :class="[
                `data-table__th--${col.align ?? 'start'}`,
                { 'data-table__th--sortable': col.sortable, 'data-table__th--sorted': sort?.key === col.key }
              ]"
              :style="{ width: col.width }"
              @click="handleSort(col)"
            >
              <div class="data-table__th-content">
                <span>{{ col.title }}</span>
                <v-icon
                  v-if="col.sortable"
                  :icon="getSortIcon(col.key)"
                  size="16"
                  :class="{ 'data-table__sort-icon--active': sort?.key === col.key }"
                />
              </div>
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody class="data-table__body">
          <tr
            v-for="item in items"
            :key="item.id"
            class="data-table__row"
            :class="{
              'data-table__row--clickable': rowClickEnabled,
              'data-table__row--selected': selectedKeys.includes(item.id)
            }"
            @click="handleRowClick(item)"
          >
            <!-- Row Checkbox -->
            <td v-if="showCheckboxes" class="data-table__td data-table__td--center" @click.stop>
              <v-checkbox
                :model-value="selectedKeys.includes(item.id)"
                hide-details
                density="compact"
                @update:model-value="handleRowCheckbox(item)"
              />
            </td>

            <!-- Cells -->
            <td
              v-for="col in columns"
              :key="col.key"
              class="data-table__td"
              :class="`data-table__td--${col.align ?? 'start'}`"
            >
              <!-- Status Badge -->
              <template v-if="col.cellType === 'status-badge'">
                <span
                  class="data-table__status-badge"
                  :style="getStatusBadgeStyle(String(item[col.key] ?? ''))"
                >
                  {{ getStatusLabel(String(item[col.key] ?? '')) }}
                </span>
              </template>

              <!-- Link -->
              <template v-else-if="col.cellType === 'link'">
                <a class="data-table__link" @click.stop="emit('click:row', item)">
                  {{ getCellValue(item, col.key) }}
                </a>
              </template>

              <!-- Action Buttons (delegated to slot) -->
              <template v-else-if="col.cellType === 'action-buttons'">
                <slot :name="`cell-${col.key}`" :item="item" />
              </template>

              <!-- Checkbox -->
              <template v-else-if="col.cellType === 'checkbox'">
                <v-checkbox
                  :model-value="Boolean(item[col.key])"
                  hide-details
                  density="compact"
                  disabled
                />
              </template>

              <!-- Default text -->
              <template v-else>
                {{ getCellValue(item, col.key) }}
              </template>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- ==================== Pagination ==================== -->
      <div v-if="showPagination" class="data-table__pagination">
        <div class="data-table__pagination-left">
          <span class="data-table__pagination-info">
            {{ PAGINATION_LABELS.totalItems }}: {{ totalCountLabel }}
          </span>
        </div>

        <div class="data-table__pagination-center">
          <!-- Prev -->
          <v-btn
            icon="mdi-chevron-left"
            variant="text"
            size="small"
            :disabled="pagination.currentPage === 1"
            @click="handlePrevPage"
          />

          <!-- Page Numbers -->
          <template v-for="(page, idx) in pageNumbers" :key="`page-${idx}`">
            <span v-if="page === '...'" class="data-table__page-ellipsis">...</span>
            <v-btn
              v-else
              :color="pagination.currentPage === page ? 'primary' : 'default'"
              :variant="pagination.currentPage === page ? 'tonal' : 'text'"
              size="small"
              class="data-table__page-btn"
              @click="handlePageClick(page)"
            >
              {{ page }}
            </v-btn>
          </template>

          <!-- Next -->
          <v-btn
            icon="mdi-chevron-right"
            variant="text"
            size="small"
            :disabled="pagination.currentPage === pagination.totalPages"
            @click="handleNextPage"
          />
        </div>

        <div class="data-table__pagination-right">
          <select
            class="data-table__page-size-select"
            :value="pagination.pageSize"
            @change="handlePageSizeChange"
          >
            <option v-for="opt in PAGE_SIZE_OPTIONS" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/common/data-table';
</style>
