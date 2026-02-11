import type { ProjectItem, ProjectListResponse } from '../entities/entities'
import type { SearchFilters } from '../entities/entities'
import type { SearchCondition } from '../entities/search.entities'

export interface FetchProjectsParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters: SearchFilters
  searchMode: 'simple' | 'advanced'
  conditions?: SearchCondition[]
}

export interface ProjectListRepository {
  fetchProjects: (params: FetchProjectsParams) => Promise<ProjectListResponse>
}

