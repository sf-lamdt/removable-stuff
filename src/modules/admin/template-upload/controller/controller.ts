/**
 * UI-046: Template Upload/Edit
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { TemplateFormData } from '../entities/entities'
import { MAX_FILE_SIZE } from '../consts/upload.constants'

interface TemplateUploadController {
  // State
  formData: Ref<TemplateFormData>
  isEditing: Ref<boolean>
  templateId: Ref<string | null>
  isSaving: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Actions
  initialize: () => void
  handleFileChange: (file: File | null) => void
  validateForm: () => boolean
  handleSave: () => Promise<void>
  handleCancel: () => void
}

interface TemplateUploadControllerDeps {}

const createTemplateUploadControllerStore = (deps: TemplateUploadControllerDeps = {}) =>
  defineStore('templateUploadController', (): TemplateUploadController => {
    const router = useRouter()
    const route = useRoute()

    // State
    const formData = ref<TemplateFormData>({
      name: '',
      client: '',
      description: '',
      file: null
    })
    const isEditing = ref(false)
    const templateId = ref<string | null>(null)
    const isSaving = ref(false)
    const errors = ref<Record<string, string>>({})

    // Actions
    const initialize = () => {
      // Check if editing
      templateId.value = (route.params.templateId as string) || null
      isEditing.value = !!templateId.value

      if (isEditing.value) {
        // Load template data (mocked)
        formData.value = {
          name: 'トヨタ自動車標準テンプレート',
          client: 'トヨタ自動車',
          description: 'トヨタ自動車向けの標準的なRAテンプレートです',
          file: null
        }
      }
    }

    const handleFileChange = (file: File | null) => {
      errors.value.file = ''

      if (!file) {
        formData.value.file = null
        return
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        errors.value.file = 'ファイルサイズは10MB以下にしてください'
        return
      }

      formData.value.file = file
    }

    const validateForm = (): boolean => {
      errors.value = {}

      if (!formData.value.name.trim()) {
        errors.value.name = 'テンプレート名を入力してください'
      }

      if (!formData.value.client.trim()) {
        errors.value.client = '客先を入力してください'
      }

      if (!isEditing.value && !formData.value.file) {
        errors.value.file = 'ファイルを選択してください'
      }

      return Object.keys(errors.value).length === 0
    }

    const handleSave = async () => {
      if (!validateForm()) {
        return
      }

      isSaving.value = true

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500))

        alert(isEditing.value ? 'テンプレートを更新しました' : 'テンプレートを保存しました')
        router.push({ name: ROUTE_NAMES.UI_045 })
      } catch (error) {
        console.error('Failed to save template:', error)
        errors.value.general = 'テンプレートの保存に失敗しました'
      } finally {
        isSaving.value = false
      }
    }

    const handleCancel = () => {
      if (confirm('入力内容を破棄してよろしいですか？')) {
        router.push({ name: ROUTE_NAMES.UI_045 })
      }
    }

    return {
      formData,
      isEditing,
      templateId,
      isSaving,
      errors,
      initialize,
      handleFileChange,
      validateForm,
      handleSave,
      handleCancel
    }
  })

export const useTemplateUploadController = createTemplateUploadControllerStore()
export const createTemplateUploadControllerWithDeps = createTemplateUploadControllerStore
