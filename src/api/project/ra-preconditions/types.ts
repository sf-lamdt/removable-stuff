/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SaveRaPreconditionsRequestDTO {
  saveMode: string
  workContentPrep?: string
  workContentMain?: string
  workContentCleanup?: string
  materialsHandled?: string
  equipmentTools?: string
  humanConditionsCount?: string
  humanConditionsSkills?: string
  humanConditionsSurrounding?: string
  locationConstraints?: string
  safetyRegulations?: string
}

// ==================== DTOs ====================

export interface PreconditionSectionsDTO {
  workContentPrep: string | null
  workContentMain: string | null
  workContentCleanup: string | null
  materialsHandled: string | null
  equipmentTools: string | null
  humanConditionsCount: string | null
  humanConditionsSkills: string | null
  humanConditionsSurrounding: string | null
  locationConstraints: string | null
  safetyRegulations: string | null
}

export interface GetRaPreconditionsResponseDTO {
  preconditionId: string
  projectId: string
  versionId: string
  isEditable: boolean
  sections: PreconditionSectionsDTO
}

export interface SaveRaPreconditionsResponseDTO {
  preconditionId: string
  projectId: string
  versionId: string
  savedAt: string
}
