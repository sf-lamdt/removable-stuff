/**
 * UI-033: Org Hierarchy Approval Route View
 * Module exports
 */

export {
  useOrgHierarchyController,
  createOrgHierarchyControllerWithDeps
} from './controller/controller'
export * from './entities/entities'
export { default as OrgHierarchyView } from './view/OrgHierarchyView.vue'
