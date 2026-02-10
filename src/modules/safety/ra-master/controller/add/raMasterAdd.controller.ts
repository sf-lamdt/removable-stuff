import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useRAMasterDataController } from '../controller'

type RaType = 'HAZARD' | 'MITIGATION'

export const useRaMasterAddController = defineStore('raMasterAddController', () => {
  // 1. Dependency
  const router = useRouter()
  const route = useRoute()
  const listCtl = useRAMasterDataController()

  // 2. State Form
  const type = ref<RaType>('HAZARD')
  const codeMode = ref<'AUTO' | 'MANUAL'>('AUTO')
  const codeManual = ref('')

  const name = ref('')
  const category = ref<string | null>(null)
  const description = ref('')
  const relatedHazards = ref<string[]>([])

  // 3. UI State (Dialogs, Snackbar)
  const showSaveConfirm = ref(false)
  const showCancelConfirm = ref(false)
  const snackbar = ref(false)
  const snackText = ref('')

  // 4. Options Data
  const typeOptions = [
    { title: '危険源', value: 'HAZARD' },
    { title: '低減対策', value: 'MITIGATION' }
  ]
  const categoryOptions = ref(['作業', '設備', '環境', '化学物質', 'その他'])
  const hazardOptions = ref([
    { title: 'HZ-001｜転倒・滑り', value: 'HZ-001' },
    { title: 'HZ-002｜高所からの落下', value: 'HZ-002' }
  ])

  const isMitigation = computed(() => type.value === 'MITIGATION')

  const autoCodePreview = computed(() => {
    const prefix = type.value === 'HAZARD' ? 'HZ' : 'MT'
    const ymd = new Date().toISOString().slice(0, 10).replace(/-/g, '')
    return `${prefix}-${ymd}-001`
  })

  const init = () => {
    reset()
    const queryType = route.query.type as string
    if (queryType === 'SAFETY_MEASURES' || queryType === 'MITIGATION') {
      type.value = 'MITIGATION'
    } else {
      type.value = 'HAZARD'
    }
  }

  const reset = () => {
    codeMode.value = 'AUTO'
    codeManual.value = ''
    name.value = ''
    category.value = null
    description.value = ''
    relatedHazards.value = []
    showSaveConfirm.value = false
    showCancelConfirm.value = false
  }

  const toast = (msg: string) => {
    snackText.value = msg
    snackbar.value = true
  }

  const openSaveConfirm = () => {
    showSaveConfirm.value = true
  }

  const executeSave = () => {
    showSaveConfirm.value = false

    const finalCode = codeMode.value === 'AUTO' ? autoCodePreview.value : codeManual.value.trim()

    const newItem = {
      id: crypto.randomUUID(),
      code: finalCode,
      name: name.value.trim(),
      category: category.value,
      description: description.value.trim(),
      relatedHazards: isMitigation.value ? [...relatedHazards.value] : []
    }

    listCtl.$patch((s: any) => {
      if (type.value === 'HAZARD') {
        s.hazards = [newItem, ...s.hazards]
      } else {
        s.safetyMeasures = [newItem, ...s.safetyMeasures]
      }
    })

    toast('保存しました。')
    goBack()
  }

  const onCancel = () => {
    showCancelConfirm.value = true
  }

  const goBack = () => {
    const tabParam = type.value === 'MITIGATION' ? 'SAFETY_MEASURES' : 'HAZARDS'
    router.push({ name: ROUTE_NAMES.UI_043, query: { tab: tabParam } })
  }

  return {
    type,
    codeMode,
    codeManual,
    name,
    category,
    description,
    relatedHazards,
    showSaveConfirm,
    showCancelConfirm,
    snackbar,
    snackText,

    typeOptions,
    categoryOptions,
    hazardOptions,
    isMitigation,
    autoCodePreview,

    init,
    openSaveConfirm,
    executeSave,
    onCancel,
    goBack
  }
})
