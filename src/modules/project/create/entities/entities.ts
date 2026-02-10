/**
 * UI-011: Create New Project Modal
 * Entities for create project functionality
 */

export interface CreateProjectOption {
  type: 'blank' | 'copy'
  label: string
  description: string
  icon: string
  color: string
}

export interface ProjectForCopy {
  code: string
  name: string
  customer: string
  manager: string
  period: string
  status: string
}

export interface CreateProjectState {
  showModal: boolean
  showCopyDialog: boolean
  selectedCopyProject: ProjectForCopy | null
  isLoading: boolean
}

export type CreateProjectMode = 'blank' | 'copy'
