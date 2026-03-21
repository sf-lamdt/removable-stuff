/**
 * MODAL DIALOG MOCK DATA (P-08-02)
 *
 * Mock data for testing modal dialog behavior.
 * Used during development when real APIs are not available.
 */

import type { DeleteRequestContext } from '../entities/entities'

// ==================== Delete Request Mock Data ====================

/** Mock project context for delete request dialog */
export const MOCK_DELETE_REQUEST_CONTEXT: DeleteRequestContext = {
  projectCode: 'PJ-2024-001',
  projectName: '示例工事',
  projectStatus: 'APPROVED'
}

/** Mock delete request success response */
export const MOCK_DELETE_REQUEST_SUCCESS = {
  project_id: 'pj-123',
  delete_workflow_id: 'dw-456',
  workflow_status: 'PENDING_STAGE1',
  original_status: 'APPROVED',
  status: 'DELETE_WAITING',
  requested_at: new Date().toISOString()
}

/** Mock validation error response */
export const MOCK_DELETE_REQUEST_ERRORS = {
  REQUIRED_FIELD: {
    code: 'REQUIRED_FIELD',
    message: '削除理由を入力してください。'
  },
  MAX_LENGTH: {
    code: 'ERR_MAX_LENGTH',
    message: '500文字以内で入力してください。'
  },
  STATUS_CONFLICT: {
    code: 'STATUS_CONFLICT',
    message: 'プロジェクトのステータスが変更されました。'
  },
  FORBIDDEN: {
    code: 'FORBIDDEN',
    message: 'この操作を行う権限がありません。'
  },
  ALREADY_REQUESTED: {
    code: 'ERR_DELETE_ALREADY_REQUESTED',
    message: 'この工事は既に削除申請中です。'
  }
}
