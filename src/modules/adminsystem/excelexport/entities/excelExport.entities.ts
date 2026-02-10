export type ExportType =
  | 'PROJECT_LIST'
  | 'PROJECT_DETAIL'
  | 'RA_LIST'
  | 'RA_MASTER'
  | 'APPROVAL_HISTORY'
  | 'SAFETY_REPORT'
  | 'INSURANCE_LIST'
  | 'USERS'
  | 'SIGNBOARD'
  | 'AUDIT_LOG'

export type FilterFieldType = 'TEXT' | 'SELECT' | 'DATE' | 'DATE_RANGE'

export interface FilterOption {
  title: string
  value: string
}

export interface FilterField {
  key: string
  label: string
  type: FilterFieldType
  required?: boolean
  placeholder?: string
  options?: FilterOption[]
}

export type ExportFilters = Record<string, any>

export interface ExportTypeOption {
  title: string
  value: ExportType
  role: string[]
}

export interface SignboardTemplateOption {
  title: string
  value: string
}
