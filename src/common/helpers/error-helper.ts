/**
 * UX-004: Error Helper Functions
 * Convenient helper functions for common error scenarios
 */

import {
  VALIDATION_ERRORS,
  NETWORK_ERRORS,
  AUTH_ERRORS,
  BUSINESS_ERRORS,
  FILE_ERRORS,
  SUCCESS_MESSAGES,
  FIELD_NAMES,
  getValidationError,
  getNetworkError,
  getAuthError,
  getBusinessError,
  getFileError,
  getSuccessMessage
} from '../const/error-messages'

export const ValidationHelper = {
  required: (fieldName: string) => getValidationError('REQUIRED', fieldName),
  maxLength: (fieldName: string, max: number) => getValidationError('MAX_LENGTH', fieldName, max),
  minLength: (fieldName: string, min: number) => getValidationError('MIN_LENGTH', fieldName, min),
  invalidFormat: (fieldName: string) => getValidationError('INVALID_FORMAT', fieldName),
  invalidEmail: () => VALIDATION_ERRORS.INVALID_EMAIL,
  invalidPhone: () => VALIDATION_ERRORS.INVALID_PHONE,
  invalidDate: () => VALIDATION_ERRORS.INVALID_DATE,
  invalidNumber: () => VALIDATION_ERRORS.INVALID_NUMBER,
  minValue: (fieldName: string, min: number) => getValidationError('MIN_VALUE', fieldName, min),
  maxValue: (fieldName: string, max: number) => getValidationError('MAX_VALUE', fieldName, max),
  duplicate: (fieldName: string) => getValidationError('DUPLICATE', fieldName)
}

/**
 * Network error helpers
 */
export const NetworkHelper = {
  connectionError: () => getNetworkError('CONNECTION_ERROR'),
  timeout: () => getNetworkError('TIMEOUT'),
  serverError: () => getNetworkError('SERVER_ERROR'),
  notFound: () => getNetworkError('NOT_FOUND'),
  badRequest: () => getNetworkError('BAD_REQUEST')
}

/**
 * Auth error helpers
 */
export const AuthHelper = {
  sessionExpired: () => getAuthError('SESSION_EXPIRED'),
  unauthorized: () => getAuthError('UNAUTHORIZED'),
  invalidCredentials: () => getAuthError('INVALID_CREDENTIALS'),
  accountLocked: () => getAuthError('ACCOUNT_LOCKED'),
  tokenExpired: () => getAuthError('TOKEN_EXPIRED')
}

/**
 * Business error helpers
 */
export const BusinessHelper = {
  conflict: () => getBusinessError('CONFLICT'),
  alreadyExists: () => getBusinessError('ALREADY_EXISTS'),
  invalidState: () => getBusinessError('INVALID_STATE'),
  dependencyError: () => getBusinessError('DEPENDENCY_ERROR'),
  quotaExceeded: () => getBusinessError('QUOTA_EXCEEDED'),
  operationFailed: () => getBusinessError('OPERATION_FAILED')
}

/**
 * File error helpers
 */
export const FileHelper = {
  fileTooLarge: (maxSize: string) => getFileError('FILE_TOO_LARGE', maxSize),
  invalidFileType: (allowedTypes: string) => getFileError('INVALID_FILE_TYPE', allowedTypes),
  uploadFailed: () => FILE_ERRORS.UPLOAD_FAILED,
  tooManyFiles: (max: number) => getFileError('TOO_MANY_FILES', max)
}

/**
 * Success message helpers
 */
export const SuccessHelper = {
  saved: () => getSuccessMessage('SAVED'),
  created: () => getSuccessMessage('CREATED'),
  updated: () => getSuccessMessage('UPDATED'),
  deleted: () => getSuccessMessage('DELETED'),
  submitted: () => getSuccessMessage('SUBMITTED'),
  approved: () => getSuccessMessage('APPROVED'),
  rejected: () => getSuccessMessage('REJECTED'),
  uploaded: () => getSuccessMessage('UPLOADED'),
  exported: () => getSuccessMessage('EXPORTED'),
  imported: () => getSuccessMessage('IMPORTED'),
  sent: () => getSuccessMessage('SENT'),
  completed: () => getSuccessMessage('COMPLETED')
}

/**
 * All-in-one error helper
 */
export const ErrorHelper = {
  validation: ValidationHelper,
  network: NetworkHelper,
  auth: AuthHelper,
  business: BusinessHelper,
  file: FileHelper
}

/**
 * Export field names for convenience
 */
export { FIELD_NAMES }

/**
 * Utility function to handle API errors
 */
export const handleApiError = (error: any): string => {
  // Network errors
  if (!error.response) {
    return NetworkHelper.connectionError()
  }

  // HTTP status codes
  const status = error.response?.status
  switch (status) {
    case 400:
      return NetworkHelper.badRequest()
    case 401:
      return AuthHelper.sessionExpired()
    case 403:
      return AuthHelper.unauthorized()
    case 404:
      return NetworkHelper.notFound()
    case 409:
      return BusinessHelper.conflict()
    case 500:
    case 502:
    case 503:
      return NetworkHelper.serverError()
    default:
      return BusinessHelper.operationFailed()
  }
}

/**
 * Utility function to validate form field
 */
export const validateField = (
  value: any,
  fieldName: string,
  rules: {
    required?: boolean
    minLength?: number
    maxLength?: number
    pattern?: RegExp
    min?: number
    max?: number
  }
): string | null => {
  // Required check
  if (rules.required && (!value || value.toString().trim() === '')) {
    return ValidationHelper.required(fieldName)
  }

  // Skip other validations if empty and not required
  if (!value) return null

  const strValue = value.toString()

  // Min length
  if (rules.minLength && strValue.length < rules.minLength) {
    return ValidationHelper.minLength(fieldName, rules.minLength)
  }

  // Max length
  if (rules.maxLength && strValue.length > rules.maxLength) {
    return ValidationHelper.maxLength(fieldName, rules.maxLength)
  }

  // Pattern
  if (rules.pattern && !rules.pattern.test(strValue)) {
    return ValidationHelper.invalidFormat(fieldName)
  }

  // Min value (for numbers)
  if (rules.min !== undefined && Number(value) < rules.min) {
    return ValidationHelper.minValue(fieldName, rules.min)
  }

  // Max value (for numbers)
  if (rules.max !== undefined && Number(value) > rules.max) {
    return ValidationHelper.maxValue(fieldName, rules.max)
  }

  return null
}
