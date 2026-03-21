/**
 * UI-014: Step 3 - RA Mode Decision
 * Entity types
 */

export type RAMode = 'FULL_RA' | 'CUSTOMER_FILE' | null

export interface RAModeData {
  projectCode: string
  raMode: RAMode
  selectedAt?: Date
  uploadedFile?: File | null // For CUSTOMER_FILE mode only (Excel upload in Steps 4-5 for FULL_RA)
}

export interface ProjectSummary {
  // From Step 1
  projectCode: string
  projectName: string
  customer: string
  location: string
  projectPeriod: string // "YYYY-MM-DD ~ YYYY-MM-DD"
  contractAmount: number | null
  salesPerson: string
  constructionManager: string
  workLocationPillar: string
  safetyManager: string
  workSupervisor: string
  creationDate: string
  vendorName: string
  constructor: string

  // From Step 2
  totalPersonnelDays: number
  scheduleDaysCount: number
}

export interface Step3State {
  raModeData: RAModeData
  projectSummary: ProjectSummary | null
  isLoading: boolean
  isSaving: boolean
  errors: Record<string, string>
  isDirty: boolean
}

export interface RAModeOption {
  value: RAMode
  label: string
  description: string
  icon: string
  color: string
  nextStep: string
}
