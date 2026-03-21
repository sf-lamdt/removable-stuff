/**
 * FETCH LIST USE CASE (P-08-06)
 *
 * Business logic for fetching a paginated, sorted, filtered list.
 * Generic — works with any repository that implements DataTableRepository.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { TableRowItem, PaginationMeta, SortState } from '../entities/entities'
import type { DataTableRepository } from '../mock/mock-repository'

export interface FetchListInput {
  page?: number
  pageSize?: number
  sort?: SortState
  filters?: Record<string, unknown>
}

export interface FetchListOutput<T extends TableRowItem = TableRowItem> {
  items: T[]
  pagination: PaginationMeta
}

const createFetchListUseCase = <T extends TableRowItem = TableRowItem>(
  repository: DataTableRepository<T>
): UseCase<FetchListInput, FetchListOutput<T>> => {
  const execute = async (input: FetchListInput): Promise<FetchListOutput<T>> => {
    const params = {
      page: input.page ?? 1,
      pageSize: input.pageSize,
      sortBy: input.sort?.key,
      sortOrder: input.sort?.order ?? undefined,
      filters: input.filters
    }

    const result = await repository.fetchList(params)

    return {
      items: result.items,
      pagination: result.pagination
    }
  }

  return { execute }
}

export default createFetchListUseCase
