/**
 * USECASE — Project Overview (DL-03-01)
 *
 * Maps API-03-04 DTO → domain ProjectOverview entity.
 * Maps API-03-06 DTO → domain CopyProjectResult entity.
 * Delegates to repositories for data access.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { ProjectOverviewRepository } from '@/api/project/overview/repository'
import type { CopyProjectRepository } from '@/api/project/copy/repository'
import type { GetProjectOverviewResponseDTO, VersionHistoryItem } from '@/api/project/overview/types'
import type { CopyProjectResponseDTO } from '@/api/project/copy/types'
import type {
  ProjectOverview,
  VersionHistoryEntry,
  CopyProjectResult
} from '../entities/entities'

// ==================== DTO → Domain Mapping ====================

function mapVersionHistory(dto: VersionHistoryItem): VersionHistoryEntry {
  return {
    versionId: dto.version_id,
    versionNumber: dto.version_number,
    status: dto.status,
    statusDisplay: dto.status_display,
    isBaseline: dto.is_baseline,
    approvedBy: dto.approved_by,
    approvedAt: dto.approved_at
  }
}

function mapProjectOverview(dto: GetProjectOverviewResponseDTO): ProjectOverview {
  return {
    projectId: dto.project_id,
    projectCode: dto.project_code,
    projectName: dto.project_name,
    customerName: dto.customer_name,
    cmName: dto.cm_name,
    salesName: dto.sales_name,
    projectStartDate: dto.project_start_date,
    projectEndDate: dto.project_end_date,
    contractAmount: dto.contract_amount,
    currentVersion: dto.current_version,
    latestVersionId: dto.latest_version_id,
    status: dto.status,
    statusDisplay: dto.status_display,
    raMeetingStatus: dto.ra_meeting_status,
    raMeetingStatusDisplay: dto.ra_meeting_status_display,
    workLocationFactory: dto.work_location_factory,
    constructionSafetyManagerMobile: dto.construction_safety_manager_mobile,
    clientContactName: dto.client_contact_name,
    clientContactTel: dto.client_contact_tel,
    raMode: dto.ra_mode,
    cpicName: dto.cpic_name,
    constructionCompanyName: dto.construction_company_name,
    createdAt: dto.created_at,
    canCopy: dto.can_copy,
    versionHistory: dto.version_history.map(mapVersionHistory)
  }
}

function mapCopyResult(dto: CopyProjectResponseDTO): CopyProjectResult {
  return {
    newProjectId: dto.new_project_id,
    newProjectCode: dto.new_project_code,
    newVersionId: dto.new_version_id,
    sourceProjectCode: dto.source_project_code,
    status: dto.status,
    statusDisplay: dto.status_display
  }
}

// ==================== UseCase: Fetch Overview ====================

export const createProjectOverviewUseCase = (
  repository: ProjectOverviewRepository
): UseCase<string, ProjectOverview> => {
  const execute = async (
    projectId: string,
    signal?: AbortSignal
  ): Promise<ProjectOverview> => {
    void signal // reserved for future AbortController support
    const dto = await repository.getOverview(projectId)
    return mapProjectOverview(dto)
  }

  return { execute }
}

// ==================== UseCase: Copy Project ====================

export const createCopyProjectUseCase = (
  repository: CopyProjectRepository
): UseCase<string, CopyProjectResult> => {
  const execute = async (
    projectId: string,
    signal?: AbortSignal
  ): Promise<CopyProjectResult> => {
    void signal // reserved for future AbortController support
    const dto = await repository.copyProject(projectId)
    return mapCopyResult(dto)
  }

  return { execute }
}
