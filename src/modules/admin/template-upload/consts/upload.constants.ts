/**
 * UI-046: Template Upload/Edit
 * Constants
 */

// Accepted file formats
export const ACCEPTED_FILE_FORMATS = ['.xlsx', '.xls', '.docx', '.pdf']

export const ACCEPTED_FILE_TYPES = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // xlsx
  'application/vnd.ms-excel', // xls
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // docx
  'application/pdf' // pdf
]

export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
