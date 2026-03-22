<template>
  <div class="data-table-pagination d-flex justify-space-between align-center pa-4">
    <!-- Left: Total count -->
    <div
      screen-definition-document-id="P-08-06"
      screen-component-id="total_count"
      class="text-body-2 text-medium-emphasis"
    >
      検索結果: {{ total }}件
    </div>

    <!-- Center: Page navigation -->
    <div class="d-flex align-center ga-1">
      <!-- Previous page button -->
      <v-btn
        screen-definition-document-id="P-08-06"
        screen-component-id="page_prev"
        variant="text"
        size="small"
        :disabled="currentPage <= 1"
        @click="onPagePrev"
      >
        前へ
      </v-btn>

      <!-- Page number buttons -->
      <template v-for="pageNum in visiblePages" :key="pageNum">
        <span v-if="pageNum === '...'" class="px-1 text-medium-emphasis">...</span>
        <v-btn
          v-else
          screen-definition-document-id="P-08-06"
          screen-component-id="page_numbers"
          variant="text"
          size="small"
          :color="pageNum === currentPage ? 'primary' : undefined"
          :class="{ 'font-weight-bold': pageNum === currentPage }"
          @click="onPageClick(pageNum as number)"
        >
          {{ pageNum }}
        </v-btn>
      </template>

      <!-- Next page button -->
      <v-btn
        screen-definition-document-id="P-08-06"
        screen-component-id="page_next"
        variant="text"
        size="small"
        :disabled="currentPage >= totalPages"
        @click="onPageNext"
      >
        次へ
      </v-btn>
    </div>

    <!-- Right: Page size selector -->
    <div class="d-flex align-center ga-2">
      <v-select
        screen-definition-document-id="P-08-06"
        screen-component-id="page_size"
        :model-value="currentPageSize"
        :items="currentPageSizeOptions"
        density="compact"
        variant="outlined"
        hide-details
        style="max-width: 120px"
        @update:model-value="onPageSizeChange"
      >
        <template #selection="{ item }">
          {{ item.value }}件/ページ
        </template>
      </v-select>
    </div>
  </div>
</template>

<script setup lang="ts">
// ==================== P-08-06 — データテーブル / Data Table Pagination ====================
// Generated: 2026-03-21 | Figma node: 40000318:75842
// Parent screens: SC-03-01 (Project List), SC-04-01 (Pending Approval), SC-05-01 (RA Meeting),
//                 SC-05-05 (Personnel), SC-07-01 (User/Audit lists), and all other list screens.
// Purpose: Reusable pagination component for data tables with page navigation and page size selector.
//
// ==================== SDD Specification ====================
//
// Component: P-08-06 — データテーブル / Data Table (Pagination Section)
// Elements:
//   #7 page_prev (Button) — Previous page. Disabled on page 1.
//   #8 page_numbers (Button group) — Page number buttons. Current page highlighted.
//   #9 page_next (Button) — Next page. Disabled on last page.
//   #10 page_size (Dropdown) — Options: 10 / 25 / 50 / 100. Default per consumer screen.
//   #11 total_count (Display) — Total result count from API meta.total_items.
//
// ACT Reference:
//   ACT-02-01: Click page number → call API with page={n}. Refresh data. Scroll to table top.
//   ACT-02-02: Click [前へ] + current page >1 → call API with page={current-1}.
//   ACT-02-03: Click [次へ] + current page < total_pages → call API with page={current+1}.
//   ACT-02-04: Click [前へ] + current page =1 → button disabled. Unreachable.
//   ACT-02-05: Click [次へ] + current page = total_pages → button disabled. Unreachable.
//   ACT-02-06: Change page size → call API with page_size={value}&page=1. Reset to page 1.
//   ACT-02-07: API returns 400 ERR_PAGINATION_LIMIT → show toast, revert page size.
//
// ====================================================================================

import { computed } from 'vue'

// ==================== Props & Emits ====================
// Props and emits define the component's contract with parent screens.
// Parent screen provides pagination state; this component emits changes.

const props = withDefaults(defineProps<{
  total?: number
  page?: number
  pageSize?: number
  pageSizeOptions?: number[]
}>(), {
  total: 0,
  page: 1,
  pageSize: 25,
  pageSizeOptions: () => [10, 25, 50, 100],
})

const emit = defineEmits<{
  'update:page': [page: number]
  'update:page-size': [size: number]
}>()

// ==================== Internal state ====================
// Computed values derived from props. No local refs needed — all state is prop-driven.

const currentPage = computed(() => props.page)
const currentPageSize = computed(() => props.pageSize)
const currentPageSizeOptions = computed(() => props.pageSizeOptions)
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / currentPageSize.value)))

/** Generate visible page numbers with ellipsis for large page counts */
const visiblePages = computed<(number | string)[]>(() => {
  const total = totalPages.value
  const current = currentPage.value

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: (number | string)[] = [1]

  if (current > 3) {
    pages.push('...')
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (current < total - 2) {
    pages.push('...')
  }

  pages.push(total)
  return pages
})

// ==================== Action handlers ====================
// Format: screen-component-id | action description | ACT-XX reference

const onPagePrev = () => {                                     // → page_prev | go to previous page | ACT-02-02
  if (currentPage.value > 1) {
    emit('update:page', currentPage.value - 1)
  }
}

const onPageNext = () => {                                     // → page_next | go to next page | ACT-02-03
  if (currentPage.value < totalPages.value) {
    emit('update:page', currentPage.value + 1)
  }
}

const onPageClick = (pageNum: number) => {                     // → page_numbers | go to specific page | ACT-02-01
  if (pageNum !== currentPage.value) {
    emit('update:page', pageNum)
  }
}

const onPageSizeChange = (size: number) => {                   // → page_size | change items per page, reset to page 1 | ACT-02-06
  emit('update:page-size', size)
}
</script>

<style scoped lang="scss">
.data-table-pagination {
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>
