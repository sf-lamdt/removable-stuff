/**
 * UI-042: Completion Reminders
 * Module exports
 */

export {
  useCompletionReminderController,
  createCompletionReminderControllerWithDeps
} from './controller/controller'
export * from './entities/entities'
export { default as CompletionReminderView } from './view/CompletionReminderView.vue'
