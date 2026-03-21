/**
 * Mock service to get project status
 * In real app, this would come from API
 */

export interface ProjectStatusInfo {
  status: 'DRAFT' | 'AWAITING_SUBMISSION' | 'SUBMITTED' | 'APPROVED' | 'COMPLETED' | 'REJECTED'
  version: number
}

// Mock database of project statuses
// Maps project codes from dashboard to their status
const PROJECT_STATUS_MAP: Record<string, ProjectStatusInfo> = {
  // INPUT_USER projects
  'K2025-001': { status: 'DRAFT', version: 1 },
  'K2025-002': { status: 'SUBMITTED', version: 1 },
  'K2025-003': { status: 'APPROVED', version: 1 },
  'K2024-999': { status: 'COMPLETED', version: 1 },
  'K2024-998': { status: 'REJECTED', version: 1 },

  // CM projects
  'K2025-004': { status: 'APPROVED', version: 1 },
  'K2025-005': { status: 'DRAFT', version: 1 },
  'K2025-006': { status: 'AWAITING_SUBMISSION', version: 1 },
  'K2025-007': { status: 'SUBMITTED', version: 1 },
  'K2025-008': { status: 'APPROVED', version: 1 },
  'K2024-997': { status: 'COMPLETED', version: 1 },

  // APPROVER projects
  'K2025-010': { status: 'DRAFT', version: 1 },
  'K2025-011': { status: 'AWAITING_SUBMISSION', version: 1 },
  'K2025-012': { status: 'SUBMITTED', version: 1 },
  'K2025-013': { status: 'APPROVED', version: 1 },
  'K2024-996': { status: 'COMPLETED', version: 1 },

  // SAFETY projects
  'K2025-015': { status: 'DRAFT', version: 1 },
  'K2025-016': { status: 'AWAITING_SUBMISSION', version: 1 },
  'K2025-017': { status: 'SUBMITTED', version: 1 },
  'K2025-018': { status: 'APPROVED', version: 1 },
  'K2024-995': { status: 'COMPLETED', version: 1 },

  // AFFAIRS projects
  'K2025-020': { status: 'APPROVED', version: 1 },
  'K2025-021': { status: 'APPROVED', version: 1 },
  'K2025-022': { status: 'APPROVED', version: 1 }
}

export const getProjectStatus = (projectCode: string): ProjectStatusInfo => {
  return PROJECT_STATUS_MAP[projectCode] || { status: 'DRAFT', version: 1 }
}

export const isProjectApproved = (projectCode: string): boolean => {
  const info = getProjectStatus(projectCode)
  return info.status === 'APPROVED'
}
