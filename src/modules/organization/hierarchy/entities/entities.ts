/**
 * UI-033: Org Hierarchy Approval Route View
 * Entity types
 */

export interface OrgMember {
  name: string
  position: string
  level: number // 1=Staff, 2=課長, 3=部長, 4=本部長
}

export interface ApprovalWorkflow {
  id: string
  kacho: string // 課長
  bucho: string // 部長
  honbucho: string // 本部長
  description: string
}

export interface DepartmentHierarchy {
  departmentName: string
  honbucho: OrgMember[]
  bucho: OrgMember[]
  kacho: OrgMember[]
  staff: OrgMember[]
  workflows: ApprovalWorkflow[]
}

// 3-level hierarchy types (v6.1)
export interface Division {
  id: string
  name: string // 本部名
}

export interface Department {
  id: string
  name: string // 部名
  divisionId: string // 所属本部ID
}

export interface Section {
  id: string
  name: string // 課（室）名
  departmentId: string // 所属部ID
}

export interface OrgHierarchy3Level {
  division: Division | null
  department: Department | null
  section: Section | null
  hierarchy: DepartmentHierarchy | null
}

export interface OrgHierarchyState {
  departments: string[]
  selectedDepartment: string
  hierarchy: DepartmentHierarchy | null
  isLoading: boolean
  errors: Record<string, string>
  // 3-level hierarchy state (v6.1)
  divisions: Division[]
  departmentsByDivision: Department[]
  sectionsByDepartment: Section[]
  selectedDivision: string | null
  selectedDepartmentId: string | null
  selectedSectionId: string | null
}
