/**
 * UI-042: Completion Reminders (FR21) - v6.7
 * Entity types
 */

export interface OverdueProject {
  code: string
  name: string
  constructionManager: string
  customer: string
  completionDate: string
  daysOverdue: number
  lastReminderDate: string | null
  branchOffice: string // v5.6: Added 担当事業所
}

export interface CompletionReminderFilters {
  endDate: string // 工事終了日 (v5.7: single date, not range)
  branchOffice: string // 担当事業所 (v6.7: textbox + autocomplete)
}

export interface CompletionReminderState {
  overdueProjects: OverdueProject[]
  selectedProjects: string[]
  emailTemplate: string
  filters: CompletionReminderFilters
  isLoading: boolean
  isSending: boolean
  errors: Record<string, string>
}
