/**
 * UI-045: Client RA Templates
 * Entity types
 */

export type TemplateStatus = 'ACTIVE' | 'DEACTIVATED'

export interface RATemplate {
  id: string
  name: string
  client: string
  createdBy: string
  createdDate: string
  status: TemplateStatus
}

export interface RATemplateState {
  templates: RATemplate[]
  isLoading: boolean
  errors: Record<string, string>
}
