/**
 * UI-014: Step 3 - RA Mode Decision
 * Constants and configurations
 */

import type { RAModeOption } from '../entities/entities'
import type { StepIndicator } from '../../step1/entities/entities'

// Step indicators for Step 3
export const STEP3_INDICATORS: StepIndicator[] = [
  {
    step: 1,
    label: '工事基本',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 2,
    label: '作業日程',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 3,
    label: 'RA方式',
    isActive: true,
    isCompleted: false,
    isAccessible: true
  },
  {
    step: 4,
    label: 'RA前提条件',
    isActive: false,
    isCompleted: false,
    isAccessible: false // Will be enabled if FULL_RA selected
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: false,
    isCompleted: false,
    isAccessible: false // Will be enabled if FULL_RA selected
  }
]

// RA Mode options
export const RA_MODE_OPTIONS: RAModeOption[] = [
  {
    value: 'FULL_RA',
    label: '本格RA (Full RA)',
    description: 'システム標準RA入力 (System Standard RA Entry)',
    icon: 'mdi-shield-check',
    color: 'primary',
    nextStep: '→ Proceed to Steps 4-5'
  },

  {
    value: 'SIMPLE_RA',
    label: '簡易RA (Simple RA)',
    description: '客先指定RA帳票アップロード (Client RA Form Upload)',
    icon: 'mdi-file-upload',
    color: 'secondary',
    nextStep: '→ Skip Steps 4-5'
  }
]

// Validation
export const VALIDATION_MESSAGES = {
  NO_RA_MODE_SELECTED: 'RA方式を選択してください'
}

import { formatCurrency as baseFormatCurrency } from '@/common/helpers/helpers'

// Helper: Format currency
// Note: Returns '未設定' for null (specific to step3 requirements)
// For standard currency formatting, use formatCurrency from @/common/helpers/helpers
export const formatCurrency = (amount: number | null): string => {
  if (amount === null) return '未設定'
  return baseFormatCurrency(amount)
}

// Helper: Get RA mode label
export const getRAModeLabel = (mode: string | null): string => {
  const option = RA_MODE_OPTIONS.find((opt) => opt.value === mode)
  return option?.label || '未選択'
}
