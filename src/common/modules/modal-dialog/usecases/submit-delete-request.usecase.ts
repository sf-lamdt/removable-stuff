/**
 * SUBMIT DELETE REQUEST USE CASE (P-08-02)
 *
 * Business logic for submitting a project delete request (API-07-01).
 * Used by DL-08-02 Delete Request dialog.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { DeleteRequestForm, DeleteRequestContext } from '../entities/entities'
import type { ModalDialogRepository } from '../mock/mock-repository'

/** API-07-01 response */
export interface SubmitDeleteRequestResult {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  originalStatus: string
  status: string
  requestedAt: string
}

interface SubmitDeleteRequestParams {
  projectId: string
  context: DeleteRequestContext
  form: DeleteRequestForm
}

function mapToResult(dto: Record<string, unknown>): SubmitDeleteRequestResult {
  return {
    projectId: String(dto.project_id ?? ''),
    deleteWorkflowId: String(dto.delete_workflow_id ?? ''),
    workflowStatus: String(dto.workflow_status ?? ''),
    originalStatus: String(dto.original_status ?? ''),
    status: String(dto.status ?? ''),
    requestedAt: String(dto.requested_at ?? '')
  }
}

const createSubmitDeleteRequestUseCase = (
  repository: ModalDialogRepository
): UseCase<SubmitDeleteRequestParams, SubmitDeleteRequestResult> => {
  const execute = async (
    params: SubmitDeleteRequestParams
  ): Promise<SubmitDeleteRequestResult> => {
    const dto = await repository.submitDeleteRequest(params.projectId, params.form)
    return mapToResult(dto as Record<string, unknown>)
  }

  return { execute }
}

export default createSubmitDeleteRequestUseCase
