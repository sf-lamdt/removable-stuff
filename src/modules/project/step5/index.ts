/**
 * UI-016: Step 5 - RA Hazard Analysis (FR8)
 * Module exports
 */

export { useStep5Controller, createStep5ControllerWithDeps } from './controller/controller'
export * from './entities/entities'
export * from './consts/step5.constants'
export { default as Step5View } from './view/Step5View.vue'
export { default as WorkProcessBlock } from './view/components/WorkProcessBlock.vue'
export { default as HazardSelectionDialog } from './view/components/HazardSelectionDialog.vue'
