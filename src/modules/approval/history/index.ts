/**
 * UI-032: Approval History
 * Module exports
 */

export {
  useApprovalHistoryController,
  createApprovalHistoryControllerWithDeps
} from './controller/controller'
export * from './entities/entities'
export { default as ApprovalHistoryView } from './view/ApprovalHistoryView.vue'
