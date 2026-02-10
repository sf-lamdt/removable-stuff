export interface LaborInsuranceRow {
  code: string
  name: string
  client: string
  location: string
  department: DepartmentCode

  periodFrom: string
  periodTo: string

  status: LaborInsuranceStatus
  category: LaborInsuranceCategory

  contractAmount: number
  siteAddress: string
  additionAmount: number
  deductionAmount: number
  laborCostRate: number

  // v5.7: Added fields
  workContentType?: string // 労災作業内容
  projectStatus?: 'COMPLETED' | 'INCOMPLETE' | string // For 完了登録 filter
  endDate?: string // 工事終了日 for completion status calculation

  // Optional / Extra fields
  updatedAt?: string | null
}
export type LaborInsuranceStatus = 'NOT_APPLIED' | 'APPLIED' | 'EXCLUDED' // v5.7: Removed SUBMITTED, only 3 statuses
export type LaborInsuranceCategory = '361' | '362' | '370'
export type DepartmentCode = 'TOKYO' | 'OSAKA' | 'NAGOYA' | 'OTHER' | 'ALL'
export type CompletionStatus = 'ALL' | 'COMPLETED' | 'INCOMPLETE' // 完了登録 filter

// v5.7: Changed responsibleOffice to department
export interface PreviewRow {
  date: string
  projectCode: string
  projectName: string
  location: string
  workerCount: number
  department: string
}
