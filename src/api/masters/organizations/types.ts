// Request DTO (query params for GET)
export interface GetOrganizationsRequestDTO {
  format?: 'flat' | 'tree'
  level?: number
  parent_code?: string
  active?: boolean
  q?: string
}

// Response DTO — matches API response .data shape
export interface GetOrganizationsResponseDTO {
  items: OrganizationItem[]
  total: number
}

export interface OrganizationItem {
  org_id: string
  dept_code: string
  dept_name: string
  parent_dept_code: string | null
  dept_level: number
  path: string
  depth: number
  is_active: boolean
}
