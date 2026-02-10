/**
 * Own Approval History - Controller (Store)
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { OwnApprovalHistoryItem, OwnApprovalHistoryFilters } from '../entities/entities'

export const useOwnApprovalHistoryController = defineStore('own-approval-history', () => {
  // State
  const items = ref<OwnApprovalHistoryItem[]>([])
  const isLoading = ref(false)
  const filters = ref<OwnApprovalHistoryFilters>({
    dateFrom: null,
    dateTo: null,
    decision: 'ALL',
    status: 'ALL'
  })

  // Mock Data
  const mockData: OwnApprovalHistoryItem[] = [
    {
      projectCode: '25-00001',
      projectName: 'ABC工事',
      approvedAt: new Date('2025-12-01'),
      decision: 'APPROVED',
      projectStatus: 'COMPLETED'
    },
    {
      projectCode: '25-00002',
      projectName: 'XYZ工事',
      approvedAt: new Date('2025-12-03'),
      decision: 'REJECTED',
      projectStatus: 'AWAITING_SUBMISSION'
    },
    {
      projectCode: '25-00003',
      projectName: '秋葉原オフィス改修',
      approvedAt: new Date('2025-11-25'),
      decision: 'APPROVED',
      projectStatus: 'APPROVED'
    }
  ]

  // Actions
  const initialize = async () => {
    isLoading.value = true
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    items.value = [...mockData]
    isLoading.value = false
  }

  const setFilter = (newFilters: Partial<OwnApprovalHistoryFilters>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  // Computed: Filtered items
  const filteredItems = computed(() => {
    return items.value.filter((item) => {
      // Decision filter
      if (filters.value.decision !== 'ALL' && item.decision !== filters.value.decision) {
        return false
      }

      // Status filter
      if (filters.value.status !== 'ALL' && item.projectStatus !== filters.value.status) {
        return false
      }

      // Date From filter
      if (filters.value.dateFrom) {
        const fromDate = new Date(filters.value.dateFrom)
        if (item.approvedAt < fromDate) return false
      }

      // Date To filter
      if (filters.value.dateTo) {
        const toDate = new Date(filters.value.dateTo)
        // Set to end of day
        toDate.setHours(23, 59, 59, 999)
        if (item.approvedAt > toDate) return false
      }

      return true
    })
  })

  const resetFilters = () => {
    filters.value = {
      dateFrom: null,
      dateTo: null,
      decision: 'ALL',
      status: 'ALL'
    }
  }

  return {
    items,
    isLoading,
    filters,
    filteredItems,
    initialize,
    setFilter,
    resetFilters
  }
})
