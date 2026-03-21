/**
 * DATA TABLE MOCK REPOSITORY (P-08-06)
 *
 * Mock repository simulating paginated list API calls.
 * Used during development when real APIs are not available.
 */

import type { TableRowItem, PaginationMeta } from '../entities/entities'
import { DEFAULT_PAGE_SIZE } from '../consts/data-table.constants'
import {
  MOCK_DATA_TABLE_ITEMS,
  MOCK_PAGINATION_META
} from './data-table.mock'

export interface FetchListResult<T extends TableRowItem = TableRowItem> {
  items: T[]
  pagination: PaginationMeta
}

export interface DataTableRepository<T extends TableRowItem = TableRowItem> {
  fetchList: (params: {
    page?: number
    pageSize?: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    filters?: Record<string, unknown>
  }) => Promise<FetchListResult<T>>
}

// Simulated network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const createDataTableMockRepository = <
  T extends TableRowItem = TableRowItem
>(): DataTableRepository<T> => {
  /**
   * Mock: Fetch paginated list
   * Simulates GET /api/v1/{resource} with pagination + sort
   */
  const fetchList = async (params: {
    page?: number
    pageSize?: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    filters?: Record<string, unknown>
  }): Promise<FetchListResult<T>> => {
    const { page = 1, pageSize = DEFAULT_PAGE_SIZE } = params

    await delay(600) // Simulate API latency

    // For demo, return all mock items with pagination metadata
    const items = MOCK_DATA_TABLE_ITEMS as unknown as T[]

    const pagination: PaginationMeta = {
      totalItems: MOCK_PAGINATION_META.totalItems,
      totalPages: Math.ceil(MOCK_PAGINATION_META.totalItems / pageSize),
      currentPage: page,
      pageSize
    }

    return { items, pagination }
  }

  return { fetchList }
}

export default createDataTableMockRepository
