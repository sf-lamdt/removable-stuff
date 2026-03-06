/**
 * UI-012: Step 1 - Project Basic Info
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { ProjectBasicInfo, StepIndicator } from '../entities/entities'
import type { User } from '@/common/entities/user.entities'
import {
  EMPTY_PROJECT_BASIC_INFO,
  STEP_INDICATORS,
  FORM_FIELDS,
  CUSTOMER_OPTIONS,
  LOCATION_OPTIONS,
  SALES_GROUP_OPTIONS,
  SALES_PERSON_BY_GROUP,
  SALES_PERSON_OPTIONS,
  CONSTRUCTION_MANAGER_BY_GROUP,
  CONSTRUCTION_MANAGER_BY_SALES,
  CONSTRUCTION_MANAGER_OPTIONS,
  WORK_CONTENT_TYPE_OPTIONS,
  generateProjectCode
} from '../consts/step1.constants'
import { MOCK_REPORT_CONFIGS } from '../../signboard/consts/signboard.constants'
import type { ReportType } from '../../signboard/entities/entities'
import { getProjectData } from '@/modules/project/common/services/mockProjectData'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

interface Step1Controller {
  // State
  formData: Ref<ProjectBasicInfo>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  saveSuccess: Ref<boolean>
  errors: Ref<Record<string, string>>
  isDirty: Ref<boolean>
  mode: Ref<'blank' | 'copy' | 'version'>
  copiedFromCode: Ref<string | undefined>
  showCancelDialog: Ref<boolean>
  lockedFields: Ref<string[]>
  newVersion: Ref<number>

  // Computed
  stepIndicators: Ref<StepIndicator[]>
  formFields: Ref<any[]>
  customerOptions: Ref<string[]>
  locationOptions: Ref<string[]>
  salesGroupOptions: Ref<string[]>
  salesPersonOptions: Ref<string[]>
  constructionManagerOptions: Ref<string[]>
  // Form Settings Options (v6.1 - from D.21, renamed from D.23 in v3.2)
  emergencyContactFormOptions: Ref<string[]>
  workerListTypeOptions: Ref<string[]>
  workInstructionsTypeOptions: Ref<string[]>
  companySpecifiedFormOptions: Ref<string[]>
  isValid: Ref<boolean>
  canProceedToNext: Ref<boolean>

  // Actions
  initialize: () => Promise<void>
  loadFromCopy: (projectCode: string) => Promise<void>
  loadFromVersion: (projectCode: string) => Promise<void>
  generateCode: () => void
  validateForm: () => boolean
  handleSaveDraft: () => Promise<void>
  handleHandoff: () => Promise<void>
  handleNext: () => void
  handleCancel: () => void
  confirmCancel: () => void
  cancelCancelAction: () => void
  updateField: (field: keyof ProjectBasicInfo, value: any) => void
  setDirty: (dirty: boolean) => void
}

interface Step1ControllerDeps {
  // For future repository injection
  // projectRepository?: ProjectRepository
}

const createStep1ControllerStore = (_deps: Step1ControllerDeps = {}) =>
  defineStore('step1Controller', (): Step1Controller => {
    const router = useRouter()
    const route = useRoute()

    // State
    const formData = ref<ProjectBasicInfo>({ ...EMPTY_PROJECT_BASIC_INFO })
    const isLoading = ref(false)
    const isSaving = ref(false)
    const saveSuccess = ref(false)
    const errors = ref<Record<string, string>>({})
    const isDirty = ref(false)
    const mode = ref<'blank' | 'copy' | 'version'>('blank')
    const copiedFromCode = ref<string | undefined>()
    const showCancelDialog = ref(false)
    const lockedFields = ref<string[]>([])
    const newVersion = ref<number>(2)

    // Computed
    const stepIndicators = computed(() => {
      const indicators = [...STEP_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 1

      // Get visited steps for this project
      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      console.log('[Step1] Computing step indicators:', {
        projectCode,
        currentStep,
        visitedSteps,
        initialIndicators: indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      })

      // If projectCode exists, allow navigation to:
      // 1. Completed steps (always accessible)
      // 2. Steps <= currentStep (current or previous steps)
      // 3. Visited steps (steps that have been accessed before)
      if (projectCode) {
        indicators.forEach((indicator, index) => {
          const isVisited = visitedSteps.includes(indicator.step)
          // Mark steps as accessible if:
          // 1. They are completed (always accessible to go back)
          // 2. They are <= currentStep (current or previous steps)
          // 3. They have been visited before (always accessible to go back)
          const shouldBeAccessible =
            indicator.isCompleted || indicator.step <= currentStep || isVisited
          if (shouldBeAccessible) {
            indicators[index] = {
              ...indicator,
              isAccessible: true
            }
          }
          console.log(`[Step1] Step ${indicator.step}:`, {
            isCompleted: indicator.isCompleted,
            step: indicator.step,
            currentStep,
            isVisited,
            shouldBeAccessible,
            finalIsAccessible: indicators[index]!.isAccessible
          })
        })
      }

      console.log(
        '[Step1] Final step indicators:',
        indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      )

      return indicators
    })
    const formFields = computed(() => FORM_FIELDS)
    const customerOptions = computed(() => CUSTOMER_OPTIONS)
    const locationOptions = computed(() => LOCATION_OPTIONS)
    const salesGroupOptions = computed(() => SALES_GROUP_OPTIONS)

    // Filter sales person options by selected sales group
    const salesPersonOptions = computed(() => {
      const selectedGroup = formData.value.salesGroup
      if (selectedGroup && SALES_PERSON_BY_GROUP[selectedGroup]) {
        return SALES_PERSON_BY_GROUP[selectedGroup]
      }
      // Return all if no group selected
      return SALES_PERSON_OPTIONS
    })

    const constructionManagerOptions = computed(() => {
      const selectedGroup = formData.value.salesGroup
      const selectedSalesPerson = formData.value.salesPerson

      // 1. If Sales Person is selected, filter by Sales Person (most specific)
      if (selectedSalesPerson && CONSTRUCTION_MANAGER_BY_SALES[selectedSalesPerson]) {
        return CONSTRUCTION_MANAGER_BY_SALES[selectedSalesPerson]
      }

      // 2. If only Sales Group is selected, filter by Group
      if (selectedGroup && CONSTRUCTION_MANAGER_BY_GROUP[selectedGroup]) {
        return CONSTRUCTION_MANAGER_BY_GROUP[selectedGroup]
      }

      // 3. Return all if no group/person selected
      return CONSTRUCTION_MANAGER_OPTIONS
    })

    // Form Settings Options (v6.1 - from D.21 Report Sheet Config)
    const emergencyContactFormOptions = computed(() => {
      const configs = MOCK_REPORT_CONFIGS.EMERGENCY_CONTACT.filter((c) => c.is_active)
      return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
    })

    const workerListTypeOptions = computed(() => {
      const configs = MOCK_REPORT_CONFIGS.WORKER_LIST.filter((c) => c.is_active)
      return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
    })

    const workInstructionsTypeOptions = computed(() => {
      const configs = MOCK_REPORT_CONFIGS.WORK_INSTRUCTION.filter((c) => c.is_active)
      return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
    })

    const companySpecifiedFormOptions = computed(() => {
      const configs = MOCK_REPORT_CONFIGS.COMPANY_FORM.filter((c) => c.is_active)
      return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
    })

    const isValid = computed(() => {
      // Section 1.1: Required fields
      if (!formData.value.salesGroup) return false
      if (!formData.value.constructionPersonInCharge) return false
      if (!formData.value.cpicPhone) return false
      if (!formData.value.constructionManager) return false
      if (!formData.value.cmPhone) return false

      // Section 1.2: Required fields
      if (!formData.value.customerOrderNo) return false
      if (!formData.value.projectName) return false
      if (formData.value.projectName.length > 100) return false
      if (!formData.value.startDate) return false
      if (!formData.value.endDate) return false

      // Date range validation
      if (formData.value.startDate && formData.value.endDate) {
        if (new Date(formData.value.startDate) > new Date(formData.value.endDate)) {
          return false
        }
      }

      // Section 1.3: Required fields
      if (!formData.value.clientName) return false
      if (!formData.value.clientDepartment) return false
      if (!formData.value.contactName) return false
      if (!formData.value.contactPhone) return false

      // Section 1.3: Contract Type (v5.7 - 注文会社 required only when 下請)
      if (!formData.value.contractType) return false
      if (formData.value.contractType === 'sub' && !formData.value.orderingCompany) return false

      // Section 1.5: Required fields
      if (formData.value.contractAmount === null || formData.value.contractAmount === undefined)
        return false
      if (formData.value.contractAmount < 0) return false

      // Section 1.3 (merged): Work location required fields
      if (!formData.value.factoryName) return false
      if (!formData.value.address) return false
      if (!formData.value.buildingName) return false
      if (!formData.value.workLocationPillar) return false
      if (!formData.value.siteManagementDept) return false
      if (!formData.value.siteManagerName) return false
      if (!formData.value.siteManagerPhone) return false

      // Section 1.6: Required fields
      if (!formData.value.internalReferenceNo) return false
      if (!formData.value.constructionCompanyName) return false
      if (!formData.value.workSupervisor) return false
      if (!formData.value.supervisorMobilePhone) return false

      // Section 1.6: Labor Insurance (v5.7 - 労災作業内容 is required)
      if (!formData.value.workContentType) return false

      // Section 1.8: Required fields
      if (!formData.value.emergencyContactForm) return false
      if (!formData.value.workerListType) return false
      if (!formData.value.workInstructionsType) return false
      if (!formData.value.companySpecifiedForm) return false

      // Section 1.8: Risk Management Flags (v5.7 - All 7 flags required: must select 有 or 無)
      const riskFlags = [
        formData.value.riskPinchEntanglement,
        formData.value.riskVehicle,
        formData.value.riskElectricShock,
        formData.value.riskHeavyObjects,
        formData.value.riskFall,
        formData.value.riskHotWork,
        formData.value.riskEnvironment
      ]
      // All flags must have 'yes' or 'no' selected (not empty)
      const allFlagsSelected = riskFlags.every((flag) => flag === 'yes' || flag === 'no')
      if (!allFlagsSelected) return false

      return true
    })

    const canProceedToNext = computed(() => {
      return isValid.value && !isSaving.value
    })

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        // Check URL query params for mode
        const queryMode = route.query.mode as 'blank' | 'copy' | 'version' | 'edit' | undefined
        const projectCode = route.query.projectCode as string | undefined
        const queryNewVersion = route.query.newVersion as string | undefined

        if (queryMode === 'version' && projectCode) {
          // Version edit mode - Load approved project with locked fields (v5.6)
          mode.value = 'version'
          newVersion.value = queryNewVersion ? parseInt(queryNewVersion) : 2
          // UI-020 v5.6: Lock key fields that cannot change after approval
          lockedFields.value = [
            'projectCode', // System generated
            'constructionPersonInCharge', // Cannot change after approval (CPIC)
            'cpicPhone', // CPIC phone
            'constructionManager', // Cannot change after approval (CM)
            'cmPhone', // CM phone
            'customerOrderNo' // Key identifier
          ]
          await loadFromVersion(projectCode)
        } else if (queryMode === 'edit' && projectCode) {
          // Edit mode - Load DRAFT/AWAITING_SUBMISSION project (all fields editable)
          mode.value = 'blank' // Use 'blank' mode UI but load existing data
          lockedFields.value = [] // No locked fields for DRAFT/AWAITING_SUBMISSION
          await loadFromEdit(projectCode)
        } else if (queryMode === 'copy' && projectCode) {
          mode.value = 'copy'
          copiedFromCode.value = projectCode
          await loadFromCopy(projectCode)
        } else {
          // Blank mode - Clear all fields and generate new code
          mode.value = 'blank'
          formData.value = { ...EMPTY_PROJECT_BASIC_INFO }
          // Auto-select default 労災作業内容 when creating new project
          formData.value.workContentType =
            WORK_CONTENT_TYPE_OPTIONS[0] ?? formData.value.workContentType
          generateCode()
          // Auto-fill user information when creating new project
          autoFillFromUser()
        }

        isDirty.value = false

        // Mark current step as visited
        if (projectCode) {
          markStepAsVisited(projectCode, 1)
        }
      } catch (error) {
        console.error('Failed to initialize Step 1:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadFromEdit = async (projectCode: string) => {
      isLoading.value = true

      try {
        // In real app, fetch project data from API
        // const data = await projectRepository.getProjectByCode(projectCode)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Load existing project data from mock service
        const projectData = getProjectData(projectCode)

        if (projectData) {
          formData.value = {
            ...formData.value,
            projectCode: projectData.projectCode,
            projectName: projectData.projectName,
            clientName: projectData.customer,
            address: projectData.location,
            startDate: projectData.startDate,
            endDate: projectData.endDate,
            contractAmount: projectData.contractAmount,
            salesGroup: projectData.salesGroup,
            salesPerson: projectData.salesPerson,
            constructionManager: projectData.constructionManager
          }
        } else {
          errors.value.general = 'プロジェクトデータが見つかりません'
        }
      } catch (error) {
        errors.value.general = 'プロジェクトデータの取得に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadFromVersion = async (projectCode: string) => {
      isLoading.value = true

      try {
        //  In real app, fetch approved project data from API
        // const data = await projectRepository.getProjectByCode(projectCode)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Load existing approved project data from mock service
        const projectData = getProjectData(projectCode)

        if (projectData) {
          formData.value = {
            ...formData.value,
            projectCode: projectData.projectCode, // Keep same code (locked)
            projectName: projectData.projectName,
            clientName: projectData.customer, // Locked in version mode
            address: projectData.location, // Locked in version mode
            startDate: projectData.startDate,
            endDate: projectData.endDate,
            contractAmount: projectData.contractAmount,
            salesGroup: projectData.salesGroup,
            salesPerson: projectData.salesPerson,
            constructionManager: projectData.constructionManager
          }
        } else {
          errors.value.general = 'プロジェクトデータが見つかりません'
        }
      } catch (error) {
        errors.value.general = 'プロジェクトデータの取得に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadFromCopy = async (projectCode: string) => {
      isLoading.value = true

      try {
        // In real app, fetch project data from API
        // const data = await projectRepository.getProjectByCode(projectCode)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Load project data to copy
        const projectData = getProjectData(projectCode)

        if (projectData) {
          formData.value = {
            ...formData.value,
            projectCode: generateProjectCode(), // Generate new code
            projectName: `[複製] ${projectData.projectName}`,
            clientName: projectData.customer,
            address: projectData.location,
            startDate: projectData.startDate,
            endDate: projectData.endDate,
            contractAmount: projectData.contractAmount,
            salesGroup: projectData.salesGroup,
            salesPerson: projectData.salesPerson,
            constructionManager: projectData.constructionManager
          }
        } else {
          // Fallback to blank mode
          generateCode()
        }
      } catch (error) {
        errors.value.general = 'プロジェクトデータの取得に失敗しました'
        // Fallback to blank mode
        generateCode()
      } finally {
        isLoading.value = false
      }
    }

    const generateCode = () => {
      formData.value.projectCode = generateProjectCode()
    }

    /**
     * Get current user from localStorage
     */
    const getCurrentUser = (): User | null => {
      const userStr = localStorage.getItem(STORAGE_KEYS.USER)
      if (!userStr) return null

      try {
        return JSON.parse(userStr) as User
      } catch {
        return null
      }
    }

    /**
     * Auto-fill form data based on current user's role and information
     * This is called when creating a new project (blank mode)
     * Fills all possible fields with default values
     */
    const autoFillFromUser = () => {
      const user = getCurrentUser()

      let hasAutoFilled = false

      // 1. Auto-fill salesPerson and salesGroup if user's name matches
      if (user && SALES_PERSON_OPTIONS.includes(user.fullName)) {
        formData.value.salesPerson = user.fullName
        hasAutoFilled = true

        // Try to find and set salesGroup based on salesPerson
        for (const [group, persons] of Object.entries(SALES_PERSON_BY_GROUP)) {
          if (persons.includes(user.fullName)) {
            formData.value.salesGroup = group
            break
          }
        }
      }

      // 2. Auto-fill constructionManager based on role or salesGroup
      if (user) {
        // Priority 1: If user is INPUT_USER or CONSTRUCTION_MANAGER and name matches
        if (
          (user.roles.includes('INPUT_USER') || user.roles.includes('CONSTRUCTION_MANAGER')) &&
          CONSTRUCTION_MANAGER_OPTIONS.includes(user.fullName)
        ) {
          formData.value.constructionManager = user.fullName
          hasAutoFilled = true
        }
      }

      // Priority 2: If salesGroup is set, auto-fill first available constructionManager
      if (!formData.value.constructionManager && formData.value.salesGroup) {
        const cmOptions = CONSTRUCTION_MANAGER_BY_GROUP[formData.value.salesGroup]
        if (cmOptions && cmOptions.length > 0 && cmOptions[0]) {
          formData.value.constructionManager = cmOptions[0]
          hasAutoFilled = true
        }
      }

      // Priority 3: If salesPerson is set, auto-fill first available constructionManager
      if (!formData.value.constructionManager && formData.value.salesPerson) {
        const cmOptions = CONSTRUCTION_MANAGER_BY_SALES[formData.value.salesPerson]
        if (cmOptions && cmOptions.length > 0 && cmOptions[0]) {
          formData.value.constructionManager = cmOptions[0]
          hasAutoFilled = true
        }
      }

      // 3. Auto-fill default customer (first option as default) - Must be before projectName
      if (CUSTOMER_OPTIONS.length > 0 && !formData.value.customer && CUSTOMER_OPTIONS[0]) {
        formData.value.customer = CUSTOMER_OPTIONS[0]
        hasAutoFilled = true
      }

      // 4. Auto-fill projectName with default value (based on customer)
      if (!formData.value.projectName) {
        const today = new Date()
        const year = today.getFullYear()
        const month = String(today.getMonth() + 1).padStart(2, '0')
        const customerName = formData.value.customer || '工事'
        formData.value.projectName = `${customerName}工事 - ${year}年${month}月`
        hasAutoFilled = true
      }

      // 5. Auto-fill default location (first option as default)
      if (LOCATION_OPTIONS.length > 0 && !formData.value.location && LOCATION_OPTIONS[0]) {
        formData.value.location = LOCATION_OPTIONS[0]
        hasAutoFilled = true
      }

      // 6. Auto-fill startDate (today's date as default)
      const today = new Date()
      const year = today.getFullYear()
      const month = String(today.getMonth() + 1).padStart(2, '0')
      const day = String(today.getDate()).padStart(2, '0')
      formData.value.startDate = `${year}-${month}-${day}`
      hasAutoFilled = true

      // 7. Auto-fill endDate (3 months from start date as default)
      if (formData.value.startDate) {
        const startDate = new Date(formData.value.startDate)
        const endDate = new Date(startDate)
        endDate.setMonth(endDate.getMonth() + 3) // Default 3 months duration

        const endYear = endDate.getFullYear()
        const endMonth = String(endDate.getMonth() + 1).padStart(2, '0')
        const endDay = String(endDate.getDate()).padStart(2, '0')
        formData.value.endDate = `${endYear}-${endMonth}-${endDay}`
        hasAutoFilled = true
      }

      // 8. Auto-fill contractAmount with default value
      if (formData.value.contractAmount === null || formData.value.contractAmount === 0) {
        // Default contract amount: 10,000,000 yen
        formData.value.contractAmount = 10_000_000
        hasAutoFilled = true
      }

      // 9. Auto-select first item for dropdowns that are still empty

      // salesGroup: If not filled, select first option
      if (!formData.value.salesGroup && SALES_GROUP_OPTIONS.length > 0 && SALES_GROUP_OPTIONS[0]) {
        formData.value.salesGroup = SALES_GROUP_OPTIONS[0]
        hasAutoFilled = true
      }

      // salesPerson: If not filled and salesGroup is set, select first option from that group
      if (!formData.value.salesPerson && formData.value.salesGroup) {
        const salesPersons = SALES_PERSON_BY_GROUP[formData.value.salesGroup]
        if (salesPersons && salesPersons.length > 0 && salesPersons[0]) {
          formData.value.salesPerson = salesPersons[0]
          hasAutoFilled = true
        } else if (SALES_PERSON_OPTIONS.length > 0 && SALES_PERSON_OPTIONS[0]) {
          // Fallback to first option from all options
          formData.value.salesPerson = SALES_PERSON_OPTIONS[0]
          hasAutoFilled = true
        }
      }

      // constructionManager: If not filled after all logic, select first option
      if (
        !formData.value.constructionManager &&
        CONSTRUCTION_MANAGER_OPTIONS.length > 0 &&
        CONSTRUCTION_MANAGER_OPTIONS[0]
      ) {
        formData.value.constructionManager = CONSTRUCTION_MANAGER_OPTIONS[0]
        hasAutoFilled = true
      }

      // 10. Auto-fill orderingCompany from clientName if clientName is set
      if (formData.value.clientName && !formData.value.orderingCompany) {
        formData.value.orderingCompany = formData.value.clientName
        hasAutoFilled = true
      }

      if (hasAutoFilled) {
        console.log('Auto-filled form data:', {
          userName: user?.fullName || 'N/A',
          roles: user?.roles || [],
          filledFields: {
            projectName: formData.value.projectName,
            customer: formData.value.customer,
            location: formData.value.location,
            salesGroup: formData.value.salesGroup,
            salesPerson: formData.value.salesPerson,
            constructionManager: formData.value.constructionManager,
            startDate: formData.value.startDate,
            endDate: formData.value.endDate,
            contractAmount: formData.value.contractAmount
          }
        })
      }
      // Note: Don't set isDirty = true here because auto-fill is not user input
    }

    const validateForm = (): boolean => {
      errors.value = {}

      // Section 1.1: Meiji Denki & Personnel Assignment
      if (!formData.value.salesGroup) {
        errors.value.salesGroup = 'セールスは必須です'
        return false
      }
      if (!formData.value.constructionPersonInCharge) {
        errors.value.constructionPersonInCharge = '工事担当者は必須です'
        return false
      }
      if (!formData.value.cpicPhone) {
        errors.value.cpicPhone = '工事担当者TELは必須です'
        return false
      }
      if (!formData.value.constructionManager) {
        errors.value.constructionManager = '工事責任者は必須です'
        return false
      }
      if (!formData.value.cmPhone) {
        errors.value.cmPhone = '工事責任者TELは必須です'
        return false
      }

      // Section 1.2: Basic Project Info
      if (!formData.value.customerOrderNo) {
        errors.value.customerOrderNo = '客先注文番号は必須です'
        return false
      }
      if (!formData.value.projectName) {
        errors.value.projectName = '工事名称は必須です'
        return false
      }
      if (formData.value.projectName.length > 100) {
        errors.value.projectName = '工事名称は100文字以内で入力してください'
        return false
      }
      if (!formData.value.startDate) {
        errors.value.startDate = '工事期間（開始）は必須です'
        return false
      }
      if (!formData.value.endDate) {
        errors.value.endDate = '工事期間（終了）は必須です'
        return false
      }

      // Date range validation
      if (formData.value.startDate && formData.value.endDate) {
        if (new Date(formData.value.startDate) > new Date(formData.value.endDate)) {
          errors.value.endDate = '終了日は開始日以降を選択してください'
          return false
        }
      }

      // Section 1.3: Client & Work Location Information (MERGED v5.6)
      // Client Information
      if (!formData.value.clientName) {
        errors.value.clientName = '会社名は必須です'
        return false
      }
      if (!formData.value.clientDepartment) {
        errors.value.clientDepartment = '作業管理部署名は必須です'
        return false
      }
      if (!formData.value.contactName) {
        errors.value.contactName = '担当者名は必須です'
        return false
      }
      if (!formData.value.contactPhone) {
        errors.value.contactPhone = 'TELは必須です'
        return false
      }
      // Work Location
      if (!formData.value.factoryName) {
        errors.value.factoryName = '工場名は必須です'
        return false
      }
      if (!formData.value.address) {
        errors.value.address = '住所は必須です'
        return false
      }
      if (!formData.value.buildingName) {
        errors.value.buildingName = '建屋名は必須です'
        return false
      }
      if (!formData.value.workLocationPillar) {
        errors.value.workLocationPillar = '作業場所(柱位置)は必須です'
        return false
      }
      if (!formData.value.siteManagementDept) {
        errors.value.siteManagementDept = '現場管理部署名は必須です'
        return false
      }
      if (!formData.value.siteManagerName) {
        errors.value.siteManagerName = '担当者名は必須です'
        return false
      }
      if (!formData.value.siteManagerPhone) {
        errors.value.siteManagerPhone = 'TELは必須です'
        return false
      }

      // Section 1.3: Contract Type (v5.7 - 注文会社 required only when 下請)
      if (!formData.value.contractType) {
        errors.value.contractType = '請負区分は必須です'
        return false
      }
      if (formData.value.contractType === 'sub' && !formData.value.orderingCompany) {
        errors.value.orderingCompany = '注文会社は必須です（下請選択時）'
        return false
      }

      // Section 1.5: Contract Amount
      if (formData.value.contractAmount === null || formData.value.contractAmount === undefined) {
        errors.value.contractAmount = '工事請負金額は必須です'
        return false
      }
      if (formData.value.contractAmount < 0) {
        errors.value.contractAmount = '金額は0以上で入力してください'
        return false
      }

      // Section 1.6: Construction Company
      if (!formData.value.internalReferenceNo) {
        errors.value.internalReferenceNo = '当社件名親伝番は必須です'
        return false
      }
      if (!formData.value.constructionCompanyName) {
        errors.value.constructionCompanyName = '会社名は必須です'
        return false
      }
      if (!formData.value.workSupervisor) {
        errors.value.workSupervisor = '作業責任者(安全衛生責任者)は必須です'
        return false
      }
      if (!formData.value.supervisorMobilePhone) {
        errors.value.supervisorMobilePhone = '携帯電話番号は必須です'
        return false
      }

      // Section 1.6: Labor Insurance (v5.7 - 労災作業内容 is required)
      if (!formData.value.workContentType) {
        errors.value.workContentType = '労災作業内容は必須です'
        return false
      }

      // Section 1.8: Form Settings
      if (!formData.value.emergencyContactForm) {
        errors.value.emergencyContactForm = '緊急連絡表設定は必須です'
        return false
      }
      if (!formData.value.workerListType) {
        errors.value.workerListType = '作業者名簿・資格一覧表は必須です'
        return false
      }
      if (!formData.value.workInstructionsType) {
        errors.value.workInstructionsType = '作業指示書・KYM実施記録は必須です'
        return false
      }
      if (!formData.value.companySpecifiedForm) {
        errors.value.companySpecifiedForm = '各社指定帳票は必須です'
        return false
      }

      // Section 1.8: Risk Management Flags (v5.7 - All 7 flags required: must select 有 or 無)
      const riskFlags = [
        {
          key: 'riskPinchEntanglement',
          value: formData.value.riskPinchEntanglement,
          label: '挟まれ・巻込まれ'
        },
        { key: 'riskVehicle', value: formData.value.riskVehicle, label: '車輌' },
        { key: 'riskElectricShock', value: formData.value.riskElectricShock, label: '感電' },
        { key: 'riskHeavyObjects', value: formData.value.riskHeavyObjects, label: '重量物' },
        { key: 'riskFall', value: formData.value.riskFall, label: '墜落・転落' },
        { key: 'riskHotWork', value: formData.value.riskHotWork, label: '火気作業' },
        { key: 'riskEnvironment', value: formData.value.riskEnvironment, label: '環境' }
      ]

      // Check if all flags have been selected (yes or no, not empty)
      const allFlagsSelected = riskFlags.every(
        (flag) => flag.value === 'yes' || flag.value === 'no'
      )
      if (!allFlagsSelected) {
        errors.value.riskFlags = 'リスク管理フラグはすべて選択してください（有または無）'
        // Set individual errors for missing flags
        riskFlags.forEach((flag) => {
          if (flag.value !== 'yes' && flag.value !== 'no') {
            errors.value[flag.key] = `${flag.label}を選択してください`
          }
        })
        return false
      }

      return true
    }

    const handleSaveDraft = async () => {
      if (!validateForm()) {
        return
      }

      isSaving.value = true
      saveSuccess.value = false

      try {
        // In real app, save to API with status = DRAFT
        // await projectRepository.saveDraft(formData.value)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800))

        saveSuccess.value = true
        isDirty.value = false

        // Show success message (could use toast/snackbar)
        alert('一時保存しました')
      } catch (error) {
        console.error('Failed to save draft:', error)
        errors.value.general = '保存に失敗しました'
        alert('保存に失敗しました')
      } finally {
        isSaving.value = false
        // Reset success flag after 3 seconds
        setTimeout(() => {
          saveSuccess.value = false
        }, 3000)
      }

      // After saving draft, navigate back to project list (UI-010)
      router.push({
        name: ROUTE_NAMES.UI_010
      })
    }

    const handleHandoff = async () => {
      if (!validateForm()) {
        alert('入力内容を確認してください')
        return
      }

      isSaving.value = true

      try {
        // In real app, save with status = AWAITING_SUBMISSION
        // and send Email Template 6 (handover notification) to CM
        // await projectRepository.handoffToCM(formData.value)

        await new Promise((resolve) => setTimeout(resolve, 800))

        isDirty.value = false
        alert('工事責任者に引き継ぎました')

        // Redirect to project list (UI-010)
        router.push({ name: ROUTE_NAMES.UI_010 })
      } catch (error) {
        console.error('Failed to hand off to CM:', error)
        errors.value.general = '引き継ぎに失敗しました'
        alert('引き継ぎに失敗しました')
      } finally {
        isSaving.value = false
      }
    }

    const handleNext = () => {
      if (!validateForm()) {
        alert('入力内容を確認してください')
        return
      }

      // Navigate to Step 2
      const query: any = {
        projectCode: formData.value.projectCode
      }

      // Pass mode if version
      if (mode.value === 'version') {
        query.mode = 'version'
      }

      router.push({
        name: ROUTE_NAMES.UI_013,
        query
      })
    }

    const handleCancel = () => {
      if (isDirty.value) {
        // Show confirmation dialog instead of native confirm
        showCancelDialog.value = true
      } else {
        // No unsaved changes, navigate directly
        confirmCancel()
      }
    }

    const confirmCancel = () => {
      // Close dialog if open
      showCancelDialog.value = false

      // Navigate back to project list (UI-010)
      router.push({ name: ROUTE_NAMES.UI_010 })
    }

    const cancelCancelAction = () => {
      // Just close the dialog, stay on page
      showCancelDialog.value = false
    }

    const updateField = (field: keyof ProjectBasicInfo, value: any) => {
      formData.value[field] = value as never

      // Clear salesPerson when salesGroup changes
      if (field === 'salesGroup') {
        formData.value.salesPerson = ''
        formData.value.constructionManager = '' // Also clear CM when group changes
      }

      // Clear constructionManager when salesPerson changes
      if (field === 'salesPerson') {
        formData.value.constructionManager = ''
      }

      // v5.7: Clear orderingCompany when contractType changes from 'sub' to 'prime'
      if (field === 'contractType') {
        if (value === 'prime') {
          formData.value.orderingCompany = ''
        }
      }

      // Auto-fill orderingCompany from clientName when clientName is selected (only if 下請)
      if (
        field === 'clientName' &&
        value &&
        formData.value.contractType === 'sub' &&
        !formData.value.orderingCompany
      ) {
        formData.value.orderingCompany = value
      }

      isDirty.value = true

      // Clear error for this field
      if (errors.value[field]) {
        delete errors.value[field]
      }
    }

    const setDirty = (dirty: boolean) => {
      isDirty.value = dirty
    }

    return {
      // State
      formData,
      isLoading,
      isSaving,
      saveSuccess,
      errors,
      isDirty,
      mode,
      copiedFromCode,
      showCancelDialog,

      // Computed
      stepIndicators,
      formFields,
      customerOptions,
      locationOptions,
      salesGroupOptions,
      salesPersonOptions,
      constructionManagerOptions,
      // Form Settings Options (v6.1)
      emergencyContactFormOptions,
      workerListTypeOptions,
      workInstructionsTypeOptions,
      companySpecifiedFormOptions,
      isValid,
      canProceedToNext,
      lockedFields,
      newVersion,

      // Actions
      initialize,
      loadFromCopy,
      generateCode,
      validateForm,
      handleSaveDraft,
      handleNext,
      handleCancel,
      confirmCancel,
      cancelCancelAction,
      updateField,
      setDirty,
      loadFromVersion: loadFromVersion,
      handleHandoff
    }
  })

export const useStep1Controller = createStep1ControllerStore()
export const createStep1ControllerWithDeps = createStep1ControllerStore
