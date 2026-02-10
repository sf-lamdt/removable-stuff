/**
 * UX-004: Validation Rules
 * Common validation rules for form fields
 */

import { ValidationHelper, FIELD_NAMES } from '../helpers/error-helper'

export type ValidationRule = (value: any) => string | null

/**
 * Required field validation
 */
export const required = (fieldName: string): ValidationRule => {
  return (value: any) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return ValidationHelper.required(fieldName)
    }
    return null
  }
}

/**
 * Max length validation
 */
export const maxLength = (fieldName: string, max: number): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    const strValue = String(value)
    if (strValue.length > max) {
      return ValidationHelper.maxLength(fieldName, max)
    }
    return null
  }
}

/**
 * Min length validation
 */
export const minLength = (fieldName: string, min: number): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    const strValue = String(value)
    if (strValue.length < min) {
      return ValidationHelper.minLength(fieldName, min)
    }
    return null
  }
}

/**
 * Email validation
 */
export const email = (): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(String(value))) {
      return ValidationHelper.invalidEmail()
    }
    return null
  }
}

/**
 * Phone validation (Japanese format)
 */
export const phone = (): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    const phonePattern = /^0\d{9,10}$/
    if (!phonePattern.test(String(value).replace(/-/g, ''))) {
      return ValidationHelper.invalidPhone()
    }
    return null
  }
}

/**
 * Date validation
 */
export const date = (): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    const datePattern = /^\d{4}-\d{2}-\d{2}$/
    if (!datePattern.test(String(value))) {
      return ValidationHelper.invalidDate()
    }
    return null
  }
}

/**
 * Number validation
 */
export const number = (): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    if (isNaN(Number(value))) {
      return ValidationHelper.invalidNumber()
    }
    return null
  }
}

/**
 * Min value validation
 */
export const minValue = (fieldName: string, min: number): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    if (Number(value) < min) {
      return ValidationHelper.minValue(fieldName, min)
    }
    return null
  }
}

/**
 * Max value validation
 */
export const maxValue = (fieldName: string, max: number): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    if (Number(value) > max) {
      return ValidationHelper.maxValue(fieldName, max)
    }
    return null
  }
}

/**
 * Pattern validation
 */
export const pattern = (fieldName: string, regex: RegExp): ValidationRule => {
  return (value: any) => {
    if (!value) return null
    if (!regex.test(String(value))) {
      return ValidationHelper.invalidFormat(fieldName)
    }
    return null
  }
}

/**
 * Date range validation (end date must be after start date)
 */
export const dateAfter = (startDate: string, fieldName: string = '終了日'): ValidationRule => {
  return (value: any) => {
    if (!value || !startDate) return null
    if (value <= startDate) {
      return `${fieldName}は開始日より後にしてください`
    }
    return null
  }
}

/**
 * Date range validation (start date must be before end date)
 */
export const dateBefore = (endDate: string, fieldName: string = '開始日'): ValidationRule => {
  return (value: any) => {
    if (!value || !endDate) return null
    if (value >= endDate) {
      return `${fieldName}は終了日より前にしてください`
    }
    return null
  }
}

/**
 * Combine multiple validation rules
 */
export const combine = (...rules: ValidationRule[]): ValidationRule => {
  return (value: any) => {
    for (const rule of rules) {
      const error = rule(value)
      if (error) return error
    }
    return null
  }
}

/**
 * Common field validation rules
 */
export const COMMON_RULES = {
  projectName: combine(
    required(FIELD_NAMES.PROJECT_NAME),
    maxLength(FIELD_NAMES.PROJECT_NAME, 100)
  ),
  projectCode: combine(required(FIELD_NAMES.PROJECT_CODE), maxLength(FIELD_NAMES.PROJECT_CODE, 20)),
  customer: combine(required(FIELD_NAMES.CUSTOMER), maxLength(FIELD_NAMES.CUSTOMER, 100)),
  email: combine(required(FIELD_NAMES.EMAIL), email()),
  phone: combine(required(FIELD_NAMES.PHONE), phone()),
  password: combine(required(FIELD_NAMES.PASSWORD), minLength(FIELD_NAMES.PASSWORD, 8)),
  amount: combine(required(FIELD_NAMES.AMOUNT), number(), minValue(FIELD_NAMES.AMOUNT, 0)),
  description: maxLength(FIELD_NAMES.DESCRIPTION, 500)
} as const
