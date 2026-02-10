/**
 * Search Entities
 * Types and interfaces for AND/OR condition builder
 */

export type SearchProperty =
  | 'projectCode'
  | 'projectName'
  | 'customer'
  | 'status'
  | 'startDate'
  | 'endDate'
  | 'submittedDate'
  | 'constructionManager'
  | 'cpic'
  | 'division'
  | 'department'
  | 'section'

export type SearchOperator = 'EQUALS' | 'LIKE' | 'IN' | 'BETWEEN' | 'GREATER_THAN' | 'LESS_THAN'

export type SearchZone = 'and' | 'or' | 'input'

export interface SearchCondition {
  id: string
  property: SearchProperty
  label: string
  value: any
  operator: SearchOperator
  zone: SearchZone
}

export interface PropertyMetadata {
  label: string
  type: 'text' | 'select' | 'multiselect' | 'date' | 'daterange'
  operator: SearchOperator
  icon: string
}

export const PROPERTY_METADATA: Record<SearchProperty, PropertyMetadata> = {
  projectCode: {
    label: '工事コード',
    type: 'text',
    operator: 'LIKE',
    icon: 'mdi-identifier'
  },
  projectName: {
    label: '工事名称',
    type: 'text',
    operator: 'LIKE',
    icon: 'mdi-text'
  },
  customer: {
    label: '客先',
    type: 'select',
    operator: 'IN',
    icon: 'mdi-domain'
  },
  status: {
    label: 'ステータス',
    type: 'multiselect',
    operator: 'IN',
    icon: 'mdi-flag'
  },
  startDate: {
    label: '工事開始日',
    type: 'daterange',
    operator: 'BETWEEN',
    icon: 'mdi-calendar-start'
  },
  endDate: {
    label: '工事終了日',
    type: 'daterange',
    operator: 'BETWEEN',
    icon: 'mdi-calendar-end'
  },
  submittedDate: {
    label: '申請日',
    type: 'daterange',
    operator: 'BETWEEN',
    icon: 'mdi-calendar-check'
  },
  constructionManager: {
    label: '工事責任者',
    type: 'select',
    operator: 'EQUALS',
    icon: 'mdi-account-hard-hat'
  },
  cpic: {
    label: '工事担当者',
    type: 'select',
    operator: 'EQUALS',
    icon: 'mdi-account'
  },
  division: {
    label: '本部',
    type: 'select',
    operator: 'EQUALS',
    icon: 'mdi-office-building-outline'
  },
  department: {
    label: '部署',
    type: 'select',
    operator: 'EQUALS',
    icon: 'mdi-office-building'
  },
  section: {
    label: '課（室）',
    type: 'select',
    operator: 'EQUALS',
    icon: 'mdi-office-building-cog'
  }
}

/**
 * Generate unique ID for condition
 */
export const generateConditionId = (): string => {
  return `cond_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Create a new search condition
 */
export const createSearchCondition = (
  property: SearchProperty,
  value: any,
  zone: SearchZone = 'and'
): SearchCondition => {
  const metadata = PROPERTY_METADATA[property]

  return {
    id: generateConditionId(),
    property,
    label: metadata.label,
    value,
    operator: metadata.operator,
    zone
  }
}

/**
 * Format condition value for display
 */
export const formatConditionValue = (condition: SearchCondition): string => {
  const { value, operator } = condition

  if (!value) return ''

  if (Array.isArray(value)) {
    if (operator === 'BETWEEN') {
      return `${value[0]} ~ ${value[1]}`
    }
    return value.join(', ')
  }

  return String(value)
}

/**
 * Build search logic formula for display
 */
export const buildSearchLogicFormula = (conditions: SearchCondition[]): string => {
  const andConditions = conditions.filter((c) => c.zone === 'and')
  const orConditions = conditions.filter((c) => c.zone === 'or')

  const andParts = andConditions.map((c) => c.label)
  const orParts = orConditions.map((c) => c.label)

  let formula = ''

  if (andParts.length > 0) {
    formula = `(${andParts.join(' AND ')})`
  }

  if (orParts.length > 0) {
    const orFormula = `(${orParts.join(' OR ')})`
    formula = formula ? `${formula} AND ${orFormula}` : orFormula
  }

  return formula || 'すべて'
}
