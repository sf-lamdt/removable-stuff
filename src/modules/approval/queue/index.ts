/**
 * UI-030: Approval Queue
 * Module exports
 */

export {
  useApprovalQueueController,
  createApprovalQueueControllerWithDeps
} from './controller/controller'
export * from './entities/entities'
export { default as ApprovalQueueView } from './view/ApprovalQueueView.vue'
