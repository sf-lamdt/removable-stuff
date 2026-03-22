/**
 * USECASE — Project List (SC-03-01)
 *
 * Maps API-03-01 DTO → domain ProjectItem entity.
 * Delegates to ProjectListRepository for data access.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { GetProjectListRequestDTO } from '@/api/project/list/types'
import type { ProjectListRepository } from '@/api/project/list/repository'
import type { ProjectItem, ProjectListResult } from '../entities/entities'
import type { ProjectListItem } from '@/api/project/list/types'

// ==================== DTO → Domain Mapping ====================

function mapProjectItem(dto: ProjectListItem): ProjectItem {
  return {
    projectId: dto.project_id,
    projectCode: dto.project_code,
    projectName: dto.project_name,
    status: dto.status,
    statusDisplay: dto.status_display,
    customerName: dto.customer_name,
    cpicId: dto.cpic_id,
    cmId: dto.cm_id,
    cmName: dto.cm_name,
    cpicName: dto.cpic_name,
    projectStartDate: dto.project_start_date,
    projectEndDate: dto.project_end_date,
    canCopy: dto.can_copy,
    canDelete: dto.can_delete,
    raMeetingStatus: dto.ra_meeting_status,
    raMeetingStatusDisplay: dto.ra_meeting_status_display,
    deptCode: dto.dept_code,
    deptName: dto.dept_name
  }
}

// ==================== UseCase ====================

const createProjectListUseCase = (
  repository: ProjectListRepository
): UseCase<GetProjectListRequestDTO, ProjectListResult> => {
  const execute = async (
    params: GetProjectListRequestDTO,
    signal?: AbortSignal
  ): Promise<ProjectListResult> => {
    const dto = await repository.getProjectList(params, signal)
    return {
      items: (dto?.data ?? []).map(mapProjectItem),
      pagination: {
        totalItems: dto?.meta?.total_items ?? 0,
        totalPages: dto?.meta?.total_pages ?? 0,
        page: dto?.meta?.page ?? 1,
        pageSize: dto?.meta?.page_size ?? 0
      }
    }
  }

  return { execute }
}

export default createProjectListUseCase
