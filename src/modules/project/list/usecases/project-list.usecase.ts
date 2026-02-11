import type { UseCase } from '@/common/interface/usecase'
import type { ProjectListResponse, SearchFilters } from '../entities/entities'
import type { SearchCondition } from '../entities/search.entities'
import type { FetchProjectsParams, ProjectListRepository } from '../repository/repository.interface'

export interface ProjectListUseCaseInput {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters: SearchFilters
  searchMode: 'simple' | 'advanced'
  conditions?: SearchCondition[]
}

const createProjectListUseCase = (
  repository: ProjectListRepository
): UseCase<ProjectListUseCaseInput, ProjectListResponse> => {
  const execute = async (params: ProjectListUseCaseInput): Promise<ProjectListResponse> => {
    const fetchParams: FetchProjectsParams = {
      page: params.page,
      limit: params.limit,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
      filters: params.filters,
      searchMode: params.searchMode,
      conditions: params.conditions
    }

    return repository.fetchProjects(fetchParams)
  }

  return { execute }
}

export default createProjectListUseCase

