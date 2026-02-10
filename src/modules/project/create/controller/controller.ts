/**
 * UI-011: Create New Project Modal
 * Controller for create project functionality
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { CreateProjectOption, ProjectForCopy, CreateProjectMode } from '../entities/entities'
import {
  CREATE_OPTIONS,
  MOCK_COPYABLE_PROJECTS,
  COPY_DIALOG_TABLE_HEADERS
} from '../consts/create-project.constants'

interface CreateProjectController {
  // State
  showModal: Ref<boolean>
  showCopyDialog: Ref<boolean>
  selectedCopyProject: Ref<ProjectForCopy | null>
  copyableProjects: Ref<ProjectForCopy[]>
  searchQuery: Ref<string>
  isLoading: Ref<boolean>

  // Computed
  createOptions: Ref<CreateProjectOption[]>
  copyDialogHeaders: Ref<any[]>
  filteredCopyableProjects: Ref<ProjectForCopy[]>

  // Actions
  openModal: () => void
  closeModal: () => void
  handleCreateBlank: () => void
  handleCreateCopy: () => void
  openCopyDialog: () => void
  closeCopyDialog: () => void
  selectProjectToCopy: (project: ProjectForCopy) => void
  confirmCopy: (project: ProjectForCopy) => Promise<void>
}

interface CreateProjectControllerDeps {
  // For future repository injection
  // projectRepository?: ProjectRepository
}

const createCreateProjectControllerStore = (deps: CreateProjectControllerDeps = {}) =>
  defineStore('createProjectController', (): CreateProjectController => {
    const router = useRouter()

    // State
    const showModal = ref(false)
    const showCopyDialog = ref(false)
    const selectedCopyProject = ref<ProjectForCopy | null>(null)
    const copyableProjects = ref<ProjectForCopy[]>(MOCK_COPYABLE_PROJECTS)
    const searchQuery = ref('')
    const isLoading = ref(false)

    // Computed
    const createOptions = computed(() => CREATE_OPTIONS)
    const copyDialogHeaders = computed(() => COPY_DIALOG_TABLE_HEADERS)

    const filteredCopyableProjects = computed(() => {
      if (!searchQuery.value) return copyableProjects.value

      const query = searchQuery.value.toLowerCase()
      return copyableProjects.value.filter(
        (project) =>
          project.code.toLowerCase().includes(query) ||
          project.name.toLowerCase().includes(query) ||
          project.customer.toLowerCase().includes(query) ||
          project.manager.toLowerCase().includes(query)
      )
    })

    // Actions
    const openModal = () => {
      showModal.value = true
    }

    const closeModal = () => {
      showModal.value = false
      // Reset state when closing modal
      selectedCopyProject.value = null
      searchQuery.value = ''
    }

    const handleCreateBlank = () => {
      closeModal()
      // Navigate to UI-012 (Step 1) with blank mode
      router.push({
        name: ROUTE_NAMES.UI_012,
        query: { mode: 'blank' }
      })
    }

    const handleCreateCopy = () => {
      // Close main modal and open copy dialog
      closeModal()
      openCopyDialog()
    }

    const openCopyDialog = () => {
      showCopyDialog.value = true
    }

    const closeCopyDialog = () => {
      showCopyDialog.value = false
      selectedCopyProject.value = null
      searchQuery.value = ''
    }

    const selectProjectToCopy = (project: ProjectForCopy) => {
      selectedCopyProject.value = project
    }

    const confirmCopy = async (project: ProjectForCopy) => {
      if (!project) return

      isLoading.value = true

      try {
        // In real app, this would fetch the full project data to copy
        // await projectRepository.getProjectByCode(project.code)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Navigate to UI-012 (Step 1) with copy mode and project code
        router.push({
          name: ROUTE_NAMES.UI_012,
          query: {
            mode: 'copy',
            projectCode: project.code
          }
        })

        closeCopyDialog()
      } catch (error) {
        console.error('Failed to copy project:', error)
        alert('工事データの取得に失敗しました')
      } finally {
        isLoading.value = false
      }
    }

    return {
      // State
      showModal,
      showCopyDialog,
      selectedCopyProject,
      copyableProjects,
      searchQuery,
      isLoading,

      // Computed
      createOptions,
      copyDialogHeaders,
      filteredCopyableProjects,

      // Actions
      openModal,
      closeModal,
      handleCreateBlank,
      handleCreateCopy,
      openCopyDialog,
      closeCopyDialog,
      selectProjectToCopy,
      confirmCopy
    }
  })

export const useCreateProjectController = createCreateProjectControllerStore()
export const createCreateProjectControllerWithDeps = createCreateProjectControllerStore
