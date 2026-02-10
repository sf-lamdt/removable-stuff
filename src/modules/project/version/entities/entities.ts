/**
 * UI-020: Edit Approved Project (Create New Version)
 * Entity types
 */

export interface VersionEditData {
  projectCode: string
  currentVersion: number
  newVersion: number
  baseStatus: 'APPROVED'

  // Loaded from existing project
  isLoaded: boolean
  currentStep: number

  // For Step 1 field restrictions
  lockedFields: string[] // Fields that cannot be edited
}

export interface VersionEditState {
  versionData: VersionEditData
  isLoading: boolean
  isCreatingVersion: boolean
  errors: Record<string, string>
}
