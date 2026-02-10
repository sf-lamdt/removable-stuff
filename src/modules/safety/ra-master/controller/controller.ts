import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import type { HazardItem, SafetyMeasureItem } from '../entities/entities'
import { MOCK_HAZARDS, MOCK_SAFETY_MEASURES } from '../consts/ra-master.constants'

interface RAMasterDataController {
  activeTab: Ref<'HAZARDS' | 'SAFETY_MEASURES'>
  hazards: Ref<HazardItem[]>
  safetyMeasures: Ref<SafetyMeasureItem[]>
  isLoading: Ref<boolean>
  isImporting: Ref<boolean>
  isExporting: Ref<boolean>
  errors: Ref<Record<string, string>>

  initialize: () => Promise<void>
  loadData: (force?: boolean) => Promise<void>
  handleTabChange: (tab: 'HAZARDS' | 'SAFETY_MEASURES') => void
  handleImport: () => void
  handleExport: () => Promise<void>
}

const createRAMasterDataControllerStore = () =>
  defineStore('raMasterDataController', (): RAMasterDataController => {
    const activeTab = ref<'HAZARDS' | 'SAFETY_MEASURES'>('HAZARDS')
    const hazards = ref<HazardItem[]>([])
    const safetyMeasures = ref<SafetyMeasureItem[]>([])
    const isLoading = ref(false)
    const isImporting = ref(false)
    const isExporting = ref(false)
    const errors = ref<Record<string, string>>({})

    const loadData = async (force = false) => {
      if (!force && (hazards.value.length > 0 || safetyMeasures.value.length > 0)) return
      await new Promise((resolve) => setTimeout(resolve, 200))
      hazards.value = [...MOCK_HAZARDS]
      safetyMeasures.value = [...MOCK_SAFETY_MEASURES]
    }

    const initialize = async () => {
      isLoading.value = true
      errors.value = {}
      try {
        await loadData(false)
      } catch (error) {
        console.error('Failed to load RA master data:', error)
        errors.value.general = 'RAマスタデータの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const handleTabChange = (tab: 'HAZARDS' | 'SAFETY_MEASURES') => {
      activeTab.value = tab
    }

    const handleImport = () => {
      // v6.2: Import only (FR29). Actual implementation will be added with backend integration.
      alert('Excelインポート機能は未実装です（FR29）')
    }

    const handleExport = async () => {
      // v6.2: Export only (FR28). Actual implementation will be added with backend integration.
      isExporting.value = true
      try {
        await new Promise((resolve) => setTimeout(resolve, 500))
        alert('Excelエクスポート機能は未実装です（FR28）')
      } finally {
        isExporting.value = false
      }
    }

    return {
      activeTab,
      hazards,
      safetyMeasures,
      isLoading,
      isImporting,
      isExporting,
      errors,
      initialize,
      loadData,
      handleTabChange,
      handleImport,
      handleExport
    }
  })

export const useRAMasterDataController = () => createRAMasterDataControllerStore()()
