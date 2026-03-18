/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface UpdateEmailTemplateRequestDTO {
  subject?: string
  body?: string
  resetToDefault?: boolean
}

// ==================== DTOs ====================

export interface EmailTemplateDTO {
  templateCode: string
  templateNameJp: string
  subject: string
  body: string
  availableVariables: string[]
  triggerDescription: string
  recipientsDescription: string
  isDefault: boolean
  updatedAt: string
}

export interface GetEmailTemplatesResponseDTO {
  templates: EmailTemplateDTO[]
  globalVariables: string[]
}

export interface UpdateEmailTemplateResponseDTO {
  templateCode: string
  isDefault: boolean
  updatedAt: string
}
