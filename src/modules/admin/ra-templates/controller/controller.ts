/**
 * UI-045: Client RA Templates
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type { RATemplate } from '../entities/entities'
import { MOCK_RA_TEMPLATES } from '../consts/templates.constants'

interface RATemplateController {
  // State
  templates: Ref<RATemplate[]>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Actions
  initialize: () => Promise<void>
  loadTemplates: () => Promise<void>
  handleAdd: () => void
  handleEdit: (template: RATemplate) => void
  handleDeactivate: (template: RATemplate) => Promise<void>
  handleBack: () => void
}

interface RATemplateControllerDeps {}

const createRATemplateControllerStore = (deps: RATemplateControllerDeps = {}) =>
  defineStore('raTemplateController', (): RATemplateController => {
    const router = useRouter()

    // State
    const templates = ref<RATemplate[]>([])
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadTemplates()
      } catch (error) {
        console.error('Failed to load templates:', error)
        errors.value.general = 'テンプレートの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadTemplates = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      templates.value = MOCK_RA_TEMPLATES
    }

    const handleAdd = () => {
      // Create a file input element
      const fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.accept = '.json,.xlsx,.xls'

      fileInput.onchange = async (event: Event) => {
        const target = event.target as HTMLInputElement
        const file = target.files?.[0]

        if (!file) return

        try {
          isLoading.value = true
          errors.value = {}

          // Simulate file import API call
          await new Promise((resolve) => setTimeout(resolve, 500))

          // TODO: Send file to API endpoint
          // const formData = new FormData()
          // formData.append('file', file)
          // await api.post('/templates/import', formData)

          alert(`${file.name}をインポートしました`)
          await loadTemplates()
        } catch (error) {
          console.error('Failed to import template:', error)
          errors.value.import = 'テンプレートのインポートに失敗しました'
          alert('テンプレートのインポートに失敗しました')
        } finally {
          isLoading.value = false
        }
      }

      fileInput.click()
    }

    const handleEdit = (template: RATemplate) => {
      router.push({ name: ROUTE_NAMES.UI_046, params: { templateId: template.id } })
    }

    const handleDeactivate = async (template: RATemplate) => {
      const action = template.status === 'ACTIVE' ? '無効化' : '有効化'

      if (!confirm(`${template.name}を${action}しますか？`)) {
        return
      }

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Toggle status
        const targetTemplate = templates.value.find((t) => t.id === template.id)
        if (targetTemplate) {
          targetTemplate.status = targetTemplate.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE'
        }

        alert(`${action}しました`)
      } catch (error) {
        console.error('Failed to update template status:', error)
        alert(`${action}に失敗しました`)
      }
    }

    const handleBack = () => {
      goBackHelper(router, ROUTE_NAMES.DASHBOARD)
    }

    return {
      templates,
      isLoading,
      errors,
      initialize,
      loadTemplates,
      handleAdd,
      handleEdit,
      handleDeactivate,
      handleBack
    }
  })

export const useRATemplateController = createRATemplateControllerStore()
export const createRATemplateControllerWithDeps = createRATemplateControllerStore
