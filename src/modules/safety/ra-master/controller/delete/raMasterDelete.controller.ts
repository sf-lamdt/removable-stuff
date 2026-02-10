import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { HazardItem, SafetyMeasureItem } from '../../entities/entities'
import { useRAMasterDataController } from '../controller'

type TabType = 'HAZARDS' | 'SAFETY_MEASURES'
type Item = HazardItem | SafetyMeasureItem

export const useRaMasterDeleteController = defineStore('raMasterDeleteController', () => {
  const listCtl = useRAMasterDataController()

  const isOpen = ref(false)
  const isDeleting = ref(false)

  const target = ref<Item | null>(null)
  const tabType = ref<TabType>('HAZARDS')

  const referencedCount = ref<number | null>(null)
  const errorMessage = ref('')

  const typeLabel = computed(() => (tabType.value === 'HAZARDS' ? '危険源' : '低減対策'))

  const dialogTitle = computed(() => 'RAマスタデータ削除')
  const dialogMessage = computed(() => {
    if (!target.value) return ''
    const code = target.value.code ?? ''
    const displayName =
      tabType.value === 'HAZARDS'
        ? (target.value as HazardItem).hazardDescription
        : (target.value as SafetyMeasureItem).mitigationText
    return `${typeLabel.value}: ${code} ${displayName ? `(${displayName})` : ''} を削除しますか？`
  })

  const open = (item: Item, tab: TabType) => {
    target.value = item
    tabType.value = tab
    referencedCount.value = null
    errorMessage.value = ''
    isDeleting.value = false
    isOpen.value = true
  }

  const close = () => {
    if (isDeleting.value) return
    isOpen.value = false
    target.value = null
    referencedCount.value = null
    errorMessage.value = ''
  }

  async function checkRefsMock(item: Item, tab: TabType): Promise<number> {
    await new Promise((r) => setTimeout(r, 350))
    const code = String((item as any).code ?? '')
    if (code.endsWith('001')) return 2
    return 0
  }

  const confirmDelete = async () => {
    if (!target.value) return

    isDeleting.value = true
    errorMessage.value = ''
    referencedCount.value = null

    try {
      const refs = await checkRefsMock(target.value, tabType.value)
      referencedCount.value = refs

      if (refs > 0) {
        errorMessage.value = '参照している工事があるため、削除できません。'
        return
      }

      const id = target.value.id
      listCtl.$patch((s) => {
        if (tabType.value === 'HAZARDS') {
          s.hazards = s.hazards.filter((x) => x.id !== id)
        } else {
          s.safetyMeasures = s.safetyMeasures.filter((x) => x.id !== id)
        }
      })

      close()
    } catch (e) {
      console.error(e)
      errorMessage.value = '削除に失敗しました。'
    } finally {
      isDeleting.value = false
    }
  }

  return {
    // state
    isOpen,
    isDeleting,
    target,
    tabType,
    referencedCount,
    errorMessage,

    // computed
    typeLabel,
    dialogTitle,
    dialogMessage,

    // actions
    open,
    close,
    confirmDelete
  }
})
