/**
 * MODAL DIALOG MOCK REPOSITORY (P-08-02)
 *
 * Mock repository for testing dialog-related API interactions.
 */

import type { DeleteRequestForm } from '../entities/entities'
import {
  MOCK_DELETE_REQUEST_SUCCESS,
  MOCK_DELETE_REQUEST_ERRORS
} from './modal-dialog.mock'

export interface ModalDialogRepository {
  submitDeleteRequest: (
    projectId: string,
    form: DeleteRequestForm
  ) => Promise<typeof MOCK_DELETE_REQUEST_SUCCESS>
}

// Simulated network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const createModalDialogMockRepository = (): ModalDialogRepository => {
  /**
   * Mock: Submit delete request
   * Simulates API-07-01 POST /projects/{id}/delete-request
   */
  const submitDeleteRequest = async (
    _projectId: string,
    form: DeleteRequestForm
  ): Promise<typeof MOCK_DELETE_REQUEST_SUCCESS> => {
    await delay(500) // Simulate API latency

    // Validation: empty reason
    if (!form.reason || form.reason.trim().length === 0) {
      const error = new Error(MOCK_DELETE_REQUEST_ERRORS.REQUIRED_FIELD.message)
      ;(error as Error & { code: string }).code = 'REQUIRED_FIELD'
      throw error
    }

    // Validation: max length
    if (form.reason.length > 500) {
      const error = new Error(MOCK_DELETE_REQUEST_ERRORS.MAX_LENGTH.message)
      ;(error as Error & { code: string }).code = 'ERR_MAX_LENGTH'
      throw error
    }

    return MOCK_DELETE_REQUEST_SUCCESS
  }

  return { submitDeleteRequest }
}

export default createModalDialogMockRepository
