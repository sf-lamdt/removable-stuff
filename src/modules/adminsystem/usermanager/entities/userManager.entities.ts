export type UserRoleCode =
  | 'INPUT_USER'
  | 'CONSTRUCTION_MANAGER'
  | 'APPROVER'
  | 'OFFICER'
  | 'AFFAIRS'
  | 'ADMINISTRATOR'

export type UserStatus = 'ACTIVE' | 'INACTIVE'

export type DepartmentCode = 'HQ' | 'SAFETY' | 'CONSTRUCTION' | 'GENERAL_AFFAIRS' | 'IT' | 'OTHER'

export type UserRow = {
  userId: string
  nameJa: string
  nameKana: string
  email: string
  department: DepartmentCode
  roles: UserRoleCode[]
  status: UserStatus
  lastLoginAt?: string | null
  phone?: string | null
  notes?: string | null
}

export type UserSearchFilters = {
  name: string
  email: string
  role: UserRoleCode | 'ALL'
  status: UserStatus | 'ALL'
  department: DepartmentCode | 'ALL'
}

export type UpsertMode = 'create' | 'edit'

export type CsvPreviewRow = {
  rowNo: number
  userId: string
  nameJa: string
  email: string
  result: 'OK' | 'NG'
  message: string
}
