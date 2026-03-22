/**
 * ==================== DL-03-01 — Project Overview Modal Controller ====================
 * Generated: 2026-03-21
 * SDD: DL-03-01 — 工事概要モーダル / Project Overview Modal
 *
 * Pinia controller store — owns all domain state and domain actions for DL-03-01.
 * The view (ProjectOverviewModal.vue) consumes this store via storeToRefs() for
 * reactive state and calls store methods for domain actions.
 *
 * Lifecycle:
 *   - Created when dialog is opened (parent view mounts dialog)
 *   - Disposed when parent view unmounts (useStoreCleanup)
 *   - AbortController cancels in-flight requests on dispose
 *
 * ACT Reference:
 *   ACT-01: Dialog Open — API-03-04 GET /projects/{id}/overview → populate all fields
 *     01: Click row → open modal with loading spinner, call API-03-04
 *     02: 200 → populate fields #1–#16
 *     03: 401 → close modal, redirect SC-01-01
 *     04: 404 → close modal, error toast
 *     05: 500 → close modal, error toast
 *     06: 200 + version_history=[] → hide version history section
 *   ACT-02: View Detail (#19) — close modal, navigate to SC-03-08
 *   ACT-03: Copy Project (#18) — confirmation, API-03-06 POST
 *     01: can_copy=true + Role∈{CPIC,CM,Approver,Admin} → confirmation popover
 *     02: Confirm → API-03-06 POST → navigate to SC-03-02 with new_project_id
 *     03: can_copy=false → btn_copy not rendered
 *     04: Role∈{SO,GA} → btn_copy not rendered
 *     06-08: Error responses → error toast
 *     09: Cancel → close confirmation, no API call
 *   ACT-04: Close Modal (#17) — close modal, no side effect
 *
 * RBAC:
 *   btn_copy (#18): visible only when can_copy=true AND Role∈{CPIC,CM,Approver,Admin}
 *
 * API Mapping:
 *   ACT-01 → API-03-04 GET /projects/{id}/overview
 *   ACT-03 → API-03-06 POST /projects/{project_id}/copy
 * ====================================================================================
 */

import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import { useAbortController } from '@/common/composables/useAbortController'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { isAuthError, isCancelledError } from '@/common/errors/error.types'
import { useUserStore } from '@/stores/user'
import createProjectOverviewRepository from '@/api/project/overview/repository'
import createCopyProjectRepository from '@/api/project/copy/repository'
import {
  createProjectOverviewUseCase,
  createCopyProjectUseCase
} from '../usecases/project-overview.usecase'
import type { ProjectOverview, VersionHistoryEntry } from '../entities/entities'

// ==================== Store ====================

export const useProjectOverviewController = defineStore('dl-03-01-controller', () => {
  const router = useRouter()
  const { getSignal, abort } = useAbortController()
  const { handleError } = useErrorHandler()
  const userStore = useUserStore()

  // Wire dependencies
  const overviewRepository = createProjectOverviewRepository()
  const copyRepository = createCopyProjectRepository()
  const overviewUseCase = createProjectOverviewUseCase(overviewRepository)
  const copyUseCase = createCopyProjectUseCase(copyRepository)

  // ==================== 1. Domain state ====================
  // Mirrors the view's "Internal state" section.
  // The view will destructure these via storeToRefs(useProjectOverviewController()).

  const isLoading = ref(false)
  const projectCode = ref('-')                                               // → screen-component-id="project_code"
  const projectName = ref('-')                                               // → screen-component-id="project_name"
  const customerName = ref('-')                                              // → screen-component-id="customer_name"
  const workLocationFactory = ref('-')                                       // → screen-component-id="work_location_factory"
  const cmName = ref('-')                                                    // → screen-component-id="cm_name"
  const cpicName = ref('-')                                                  // → screen-component-id="cpic_name"
  const constructionCompanyName = ref('-')                                   // → screen-component-id="construction_company_name"
  const projectStartDate = ref<string | null>(null)                          // → screen-component-id="project_period" (part 1)
  const projectEndDate = ref<string | null>(null)                            // → screen-component-id="project_period" (part 2)
  const contractAmount = ref<number | null>(null)                            // → screen-component-id="contract_amount"
  const status = ref('')                                                     // → screen-component-id="status_display" (raw value)
  const statusDisplay = ref('-')                                             // → screen-component-id="status_display" (display label)
  const cmMobile = ref('-')                                                  // → screen-component-id="cm_mobile"
  const clientContactName = ref('-')                                         // → screen-component-id="client_contact_name"
  const clientContactTel = ref('-')                                          // → screen-component-id="client_contact_tel"
  const raMode = ref('-')                                                    // → screen-component-id="ra_mode"
  const raMeetingStatusDisplay = ref('-')                                    // → screen-component-id="ra_meeting_status_display"
  const versionHistory = ref<VersionHistoryEntry[]>([])                      // → screen-component-id="version_history"
  const canCopy = ref(false)                                                 // → RBAC: btn_copy visibility
  const errorMessage = ref<string | null>(null)

  // ==================== 2. Internal helpers ====================

  /** Populate all domain state refs from the fetched ProjectOverview entity */
  function populateFromOverview(overview: ProjectOverview): void {
    projectCode.value = overview.projectCode
    projectName.value = overview.projectName
    customerName.value = overview.customerName
    workLocationFactory.value = overview.workLocationFactory ?? '-'
    cmName.value = overview.cmName
    cpicName.value = overview.cpicName
    constructionCompanyName.value = overview.constructionCompanyName ?? '-'
    projectStartDate.value = overview.projectStartDate
    projectEndDate.value = overview.projectEndDate
    contractAmount.value = overview.contractAmount
    status.value = overview.status
    statusDisplay.value = overview.statusDisplay
    cmMobile.value = overview.constructionSafetyManagerMobile ?? '-'
    clientContactName.value = overview.clientContactName ?? '-'
    clientContactTel.value = overview.clientContactTel ?? '-'
    raMode.value = overview.raMode ?? '-'
    raMeetingStatusDisplay.value = overview.raMeetingStatusDisplay
    versionHistory.value = overview.versionHistory
    canCopy.value = overview.canCopy
  }

  /** Reset all domain state refs to defaults */
  function resetState(): void {
    projectCode.value = '-'
    projectName.value = '-'
    customerName.value = '-'
    workLocationFactory.value = '-'
    cmName.value = '-'
    cpicName.value = '-'
    constructionCompanyName.value = '-'
    projectStartDate.value = null
    projectEndDate.value = null
    contractAmount.value = null
    status.value = ''
    statusDisplay.value = '-'
    cmMobile.value = '-'
    clientContactName.value = '-'
    clientContactTel.value = '-'
    raMode.value = '-'
    raMeetingStatusDisplay.value = '-'
    versionHistory.value = []
    canCopy.value = false
    errorMessage.value = null
  }

  // ==================== 3. Domain handlers ====================
  // Each handler corresponds to a domain action from the SDD.
  // Format: ACT-XX | action description

  /** ACT-01: Dialog Open — API-03-04 GET /projects/{id}/overview */
  const fetchOverview = async (projectId: string): Promise<boolean> => {
    resetState()
    isLoading.value = true
    errorMessage.value = null

    try {
      const overview = await overviewUseCase.execute(projectId, getSignal())
      populateFromOverview(overview)
      return true
    } catch (err) {
      if (isCancelledError(err)) return false
      if (isAuthError(err)) {
        // ACT-01-03: 401 → close modal, redirect SC-01-01
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return false
      }
      // ACT-01-04/05: 404/500 → close modal, error toast
      handleError(err)
      errorMessage.value = err instanceof Error ? err.message : 'エラーが発生しました'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /** ACT-02: View Detail — close modal, navigate to SC-03-08 (Project Detail) */
  const viewDetail = (projectId: string): void => {
    router.push({ name: ROUTE_NAMES.SC_03_08, params: { projectId } })
  }

  /** ACT-03: Copy Project — API-03-06 POST /projects/{project_id}/copy */
  const copyProject = async (projectId: string): Promise<boolean> => {
    isLoading.value = true

    try {
      const result = await copyUseCase.execute(projectId, getSignal())
      // ACT-03-02: 201 → navigate to SC-03-02 (Step 1) with new_project_id
      router.push({ name: ROUTE_NAMES.SC_03_02, params: { projectId: result.newProjectId } })
      return true
    } catch (err) {
      if (isCancelledError(err)) return false
      if (isAuthError(err)) {
        // ACT-03-06: 401 → redirect SC-01-01
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return false
      }
      // ACT-03-07/08: 404/409 → error toast
      handleError(err)
      return false
    } finally {
      isLoading.value = false
    }
  }

  // ==================== 4. RBAC — Button Visibility (SDD §2.4 + §3 ACT-03) ====================

  /** btn_copy (#18): visible only when can_copy=true AND Role∈{CPIC,CM,Approver,Admin} */
  const isCopyVisible = (): boolean => {
    if (!canCopy.value) return false
    const role = userStore.userData?.roles[0] ?? ''
    return [
      ROLE_CODES.INPUT_USER,
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.ADMINISTRATOR
    ].includes(role)
  }

  // ==================== Return public API ====================

  return {
    // State (consumed by view via storeToRefs)
    isLoading,
    projectCode,
    projectName,
    customerName,
    workLocationFactory,
    cmName,
    cpicName,
    constructionCompanyName,
    projectStartDate,
    projectEndDate,
    contractAmount,
    status,
    statusDisplay,
    cmMobile,
    clientContactName,
    clientContactTel,
    raMode,
    raMeetingStatusDisplay,
    versionHistory,
    canCopy,
    errorMessage,

    // Actions (called by view handlers)
    fetchOverview,
    viewDetail,
    copyProject,

    // RBAC
    isCopyVisible,

    // Lifecycle
    abort
  }
})
