/**
 * USECASE
 *
 * Encapsulates business logic for project list.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { ProjectListResponse, SearchFilters, ProjectItem, ProjectListPagination } from '../entities/entities'
import type { SearchCondition } from '../entities/search.entities'
import type { FetchProjectsParams, ProjectListResponseDTO, ProjectItemDTO } from '@/api/project/list/types'
import type { ProjectListRepository } from '@/api/project/list/repository'

export interface ProjectListUseCaseInput {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters: SearchFilters
  searchMode: 'simple' | 'advanced'
  conditions?: SearchCondition[]
}

function mapProjectItem(dto: ProjectItemDTO): ProjectItem {
  return {
    code: dto.code,
    name: dto.name,
    customer: dto.customer,
    manager: dto.manager,
    period: dto.period,
    status: dto.status,
    cpic: dto.cpic,
    division: dto.division,
    department: dto.department,
    section: dto.section,
    cm: dto.cm,
    salesPerson: dto.salesPerson,
    contractAmount: dto.contractAmount,
    version: dto.version,
    taskCount: dto.taskCount,
    raMethod: dto.raMethod,
    hazardCount: dto.hazardCount,
    raMeetingStatus: dto.raMeetingStatus,
    factoryName: dto.factoryName,
    vendorName: dto.vendorName,
    supervisorPhone: dto.supervisorPhone,
    contactName: dto.contactName,
    contactPhone: dto.contactPhone,
    stepProgress: dto.stepProgress,
    versionHistory: dto.versionHistory?.map((vh) => ({
      version: vh.version,
      status: vh.status,
      date: vh.date,
      isCurrent: vh.isCurrent
    }))
  }
}

function mapPagination(dto: ProjectListResponseDTO['pagination']): ProjectListPagination {
  return {
    totalItems: dto.totalItems,
    totalPages: dto.totalPages,
    currentPage: dto.currentPage,
    itemsPerPage: dto.itemsPerPage
  }
}

function mapToProjectListResponse(dto: ProjectListResponseDTO): ProjectListResponse {
  return {
    items: dto.items.map(mapProjectItem),
    pagination: mapPagination(dto.pagination)
  }
}

const createProjectListUseCase = (
  repository: ProjectListRepository
): UseCase<ProjectListUseCaseInput, ProjectListResponse> => {
  const execute = async (
    params: ProjectListUseCaseInput,
    signal?: AbortSignal
  ): Promise<ProjectListResponse> => {
    const fetchParams: FetchProjectsParams = {
      page: params.page,
      limit: params.limit,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
      filters: params.filters,
      searchMode: params.searchMode,
      conditions: params.conditions
    }

    const dto = await repository.fetchProjects(fetchParams, signal)
    return mapToProjectListResponse(dto)
  }

  return { execute }
}

export default createProjectListUseCase
