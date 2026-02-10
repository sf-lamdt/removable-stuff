import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useRAMasterDataController } from '../controller'

type TabType = 'HAZARDS' | 'SAFETY_MEASURES'

export const useRaMasterEditController = defineStore('raMasterEditController', () => {
  // 1. Dependency Injection
  const router = useRouter()
  const route = useRoute()
  const listCtl = useRAMasterDataController()

  // 2. State & Computed Properties từ URL
  const tabType = computed<TabType>(() => (route.query.type as TabType) || 'HAZARDS')
  const isSafetyMeasures = computed(() => tabType.value === 'SAFETY_MEASURES')
  const id = computed(() => String(route.params.id || ''))

  // 3. Form State
  const code = ref('')
  const name = ref('')
  const category = ref<string | null>(null)
  const description = ref('')
  const relatedHazards = ref<string[]>([])

  // 4. UI State (Loading, Options, Snackbar)
  const isLoading = ref(false)
  const snackbar = ref(false)
  const snackText = ref('')

  const categoryOptions = ref([
    { title: '作業', value: '作業' },
    { title: '設備', value: '設備' },
    { title: '環境', value: '環境' }
  ])

  const hazardOptions = ref([
    { title: 'HZ-001 転落', value: 'HZ-001' },
    { title: 'HZ-002 感電', value: 'HZ-002' },
    { title: 'HZ-003 火災', value: 'HZ-003' }
  ])

  // 5. Computed Logic
  const canSave = computed(() => {
    return !!code.value.trim() && !!name.value.trim() && !!category.value
  })

  const pageTitle = computed(() => (isSafetyMeasures.value ? '安全対策マスタ' : '危険源マスタ'))

  // 6. Actions
  const showToast = (msg: string) => {
    snackText.value = msg
    snackbar.value = true
  }

  const goBack = () => {
    router.push({
      name: ROUTE_NAMES.UI_043,
      query: { tab: tabType.value }
    })
  }

  const load = async () => {
    if (!id.value) {
      showToast('IDが不正です。')
      // Use nextTick to avoid navigation during render
      await new Promise((resolve) => setTimeout(resolve, 100))
      goBack()
      return
    }

    isLoading.value = true
    try {
      // Giả lập lấy data từ list controller hoặc API
      // Thực tế đoạn này bạn nên gọi API getDetail(id)
      const list = isSafetyMeasures.value ? listCtl.safetyMeasures : listCtl.hazards
      const found: any = list.find((x: any) => x.id === id.value)

      // Fallback mock data nếu chưa có API thật để bạn test giao diện
      if (!found) {
        // Mock logic để test UI
        code.value = isSafetyMeasures.value ? 'SM-001' : 'HZ-001'
        name.value = isSafetyMeasures.value ? '安全帯使用' : '高所作業'
        category.value = '作業'
        description.value = isSafetyMeasures.value ? '墜落防止...' : '高所での...'
        relatedHazards.value = isSafetyMeasures.value ? ['HZ-001'] : []
      } else {
        code.value = found.code
        name.value = found.name
        category.value = found.category
        description.value = found.description
        relatedHazards.value = found.relatedHazards ? [...found.relatedHazards] : []
      }
    } catch (error) {
      console.error('Error loading edit data:', error)
      showToast('データの読み込みに失敗しました')
    } finally {
      isLoading.value = false
    }
  }

  const save = async () => {
    if (!canSave.value) return

    // Logic update vào store cha hoặc gọi API
    listCtl.$patch((s: any) => {
      const targetList = isSafetyMeasures.value ? 'safetyMeasures' : 'hazards'
      s[targetList] = s[targetList].map((x: any) =>
        x.id === id.value
          ? {
              ...x,
              name: name.value.trim(),
              category: category.value,
              description: description.value.trim(),
              relatedHazards: [...relatedHazards.value]
            }
          : x
      )
    })

    showToast('更新しました。')
    goBack()
  }

  return {
    // State
    tabType,
    isSafetyMeasures,
    id,
    code,
    name,
    category,
    description,
    relatedHazards,
    isLoading,
    snackbar,
    snackText,

    // Options
    categoryOptions,
    hazardOptions,

    // Computed
    canSave,
    pageTitle,

    // Actions
    load,
    save,
    goBack
  }
})
