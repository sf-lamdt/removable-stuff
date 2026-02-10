/**
 * UI-046: Template Upload/Edit
 * Entity types
 */

export interface TemplateFormData {
  name: string
  client: string
  description: string
  file: File | null
}

export interface TemplateUploadState {
  formData: TemplateFormData
  isEditing: boolean
  templateId: string | null
  isSaving: boolean
  errors: Record<string, string>
}
