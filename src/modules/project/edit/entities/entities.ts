/**
 * UI-019: Edit Draft/Awaiting/Rejected Project (FR3, FR5, FR16)
 * Entity types
 */

export interface EditProjectData {
  projectCode: string
  status: 'DRAFT' | 'AWAITING_SUBMISSION' | 'REJECTED'

  // Loaded from existing project
  isLoaded: boolean
  currentStep: number

  // User permissions
  canEditAllSteps: boolean // 工事責任者 (CM)
  canEditStep1And2Only: boolean // 工事担当者 (CPIC)
}

export interface RejectionInfo {
  reason: string // 却下理由
  rejectedBy: string // 却下者
  rejectedAt: string // 却下日時
}

export interface EditProjectState {
  editData: EditProjectData
  isLoading: boolean
  isSaving: boolean
  errors: Record<string, string>
  rejectionInfo: RejectionInfo | null
}
