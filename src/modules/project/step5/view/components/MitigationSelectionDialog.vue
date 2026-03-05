<script setup lang="ts">
/**
 * DL-03-06: Mitigation Selection Popup (formerly UI-DLG-012)
 * Modal for selecting mitigation measures from master data (D.16)
 */
import { ref, computed, watch } from 'vue'
import type { MasterDataItem } from '../../entities/entities'
import {
  MASTER_DATA_ITEMS,
  MASTER_DATA_CATEGORIES,
  MEASURE_FEASIBILITY_SCALE
} from '../../consts/step5.constants'

interface Props {
  modelValue: boolean
  currentValue?: string // 現在値 - current selected value
  prefilterMajor?: string // Optional: pre-filter by major category
  prefilterMedium?: string // Optional: pre-filter by medium category
  prefilterMinor?: string // Optional: pre-filter by minor category
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', item: MasterDataItem): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Filter section state
const selectedMajorCategory = ref<string>('')
const selectedMediumCategory = ref<string>('')
const selectedMinorCategory = ref<string>('')
const mitigationDescription = ref<string>('')
const measureFeasibility = ref<number | null>(null)

// Master data list selection
const highlightedRowId = ref<string | null>(null)

// Initialize with prefilter values
watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      if (props.prefilterMajor) {
        selectedMajorCategory.value = props.prefilterMajor
      }
      if (props.prefilterMedium) {
        selectedMediumCategory.value = props.prefilterMedium
      }
      if (props.prefilterMinor) {
        selectedMinorCategory.value = props.prefilterMinor
      }
    }
  },
  { immediate: true }
)

const majorCategories = computed(() => Object.keys(MASTER_DATA_CATEGORIES))

const mediumCategories = computed(() => {
  if (!selectedMajorCategory.value) return []
  return (
    MASTER_DATA_CATEGORIES[selectedMajorCategory.value as keyof typeof MASTER_DATA_CATEGORIES] || []
  )
})

const minorCategories = computed(() => {
  let items = MASTER_DATA_ITEMS

  if (selectedMajorCategory.value) {
    items = items.filter((item) => item.majorCategory === selectedMajorCategory.value)
  }

  if (selectedMediumCategory.value) {
    items = items.filter((item) => item.mediumCategory === selectedMediumCategory.value)
  }

  const uniqueMinors = [...new Set(items.map((item) => item.minorCategory))]
  return uniqueMinors.filter(Boolean)
})

// Filter items that have mitigation descriptions (for D.16)
const filteredItems = computed(() => {
  let items = MASTER_DATA_ITEMS.filter((item) => item.mitigationDescription)

  // Filter by categories
  if (selectedMajorCategory.value) {
    items = items.filter((item) => item.majorCategory === selectedMajorCategory.value)
  }

  if (selectedMediumCategory.value) {
    items = items.filter((item) => item.mediumCategory === selectedMediumCategory.value)
  }

  if (selectedMinorCategory.value) {
    items = items.filter((item) => item.minorCategory === selectedMinorCategory.value)
  }

  // Filter by mitigation description text
  if (mitigationDescription.value.trim()) {
    const searchTerm = mitigationDescription.value.trim().toLowerCase()
    items = items.filter((item) =>
      item.mitigationDescription.toLowerCase().includes(searchTerm)
    )
  }

  return items
})

// Watch for filter changes - reset dependent filters
watch(selectedMajorCategory, () => {
  selectedMediumCategory.value = ''
  selectedMinorCategory.value = ''
})

watch(selectedMediumCategory, () => {
  selectedMinorCategory.value = ''
})

// Watch for currentValue prop changes
watch(
  () => props.currentValue,
  (newValue) => {
    currentValueLabel.value = newValue || ''
  }
)

const handleClose = () => {
  emit('update:modelValue', false)
  resetSelection()
}

const handleBack = () => {
  handleClose()
}

const handleClear = () => {
  resetSelection()
}

const handleCheck = () => {
  // Validate current selection
  if (!selectedMajorCategory.value || !selectedMediumCategory.value || !mitigationDescription.value) {
    alert('大項目、中項目、低減対策を入力してください')
    return
  }
  if (measureFeasibility.value === null) {
    alert('低減値を選択してください')
    return
  }

  alert('✓ 入力内容は正常です')
}

const handleSetValue = () => {
  // Apply selection and close
  if (
    !selectedMajorCategory.value ||
    !selectedMediumCategory.value ||
    !mitigationDescription.value ||
    measureFeasibility.value === null
  ) {
    alert('すべての必須項目を入力してください')
    return
  }

  // Create item from current selection
  const item: MasterDataItem = {
    id: `custom-${Date.now()}`,
    majorCategory: selectedMajorCategory.value,
    mediumCategory: selectedMediumCategory.value,
    minorCategory: selectedMinorCategory.value,
    hazardDescription: '',
    severity: 0,
    probability: 0,
    mitigationDescription: mitigationDescription.value,
    severityAfter: 0,
    estimate: 0,
    measureFeasibility: measureFeasibility.value
  }

  emit('confirm', item)
  handleClose()
}

const resetSelection = () => {
  selectedMajorCategory.value = props.prefilterMajor || ''
  selectedMediumCategory.value = props.prefilterMedium || ''
  selectedMinorCategory.value = props.prefilterMinor || ''
  mitigationDescription.value = ''
  measureFeasibility.value = null
  highlightedRowId.value = null
  currentValueLabel.value = props.currentValue || ''
}

const selectMasterDataRow = (item: MasterDataItem) => {
  highlightedRowId.value = item.id

  // Populate top section with selected row data
  selectedMajorCategory.value = item.majorCategory
  selectedMediumCategory.value = item.mediumCategory
  selectedMinorCategory.value = item.minorCategory

  // Mitigation fields
  mitigationDescription.value = item.mitigationDescription
  measureFeasibility.value = item.measureFeasibility
}

const dialogTitle = '危険・有害要因対策の選択'

const currentValueLabel = ref(props.currentValue || '')
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="1200px" persistent scrollable>
    <v-card class="mitigation-selection-dialog">
      <!-- Header -->
      <v-card-title class="bg-black text-white pa-4">
        <div class="d-flex justify-space-between align-center">
          <span class="text-h6">【 {{ dialogTitle }} 】</span>
          <v-btn icon="mdi-close" variant="text" color="white" @click="handleClose"></v-btn>
        </div>
      </v-card-title>

      <!-- Subtitle -->
      <div class="bg-warning pa-2 text-center">
        <strong>★★★ 設定値 ★★★</strong>
      </div>

      <v-divider></v-divider>

      <v-card-text class="pa-4">
        <!-- Current Value Display -->
        <div class="mb-4">
          <v-text-field
            v-model="currentValueLabel"
            label="現在値"
            variant="outlined"
            density="compact"
            hide-details
          ></v-text-field>
        </div>

        <!-- Filter & Entry Section -->
        <v-card variant="outlined" class="mb-4 pa-3">
          <v-row dense>
            <!-- 低減対策: 大項目 > 中項目 > 小項目 + 低減対策 + 低減値 -->
            <!-- 大中小項目: read-only, copied from 危険源 section (pre-filtered) -->
            <v-col cols="12">
              <div class="d-flex ga-2 align-center">
                <span class="text-body-2 font-weight-medium">大項目</span>
                <v-text-field
                  v-model="selectedMajorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  style="min-width: 100px"
                  class="bg-grey-lighten-4"
                ></v-text-field>
                <span class="text-body-2 font-weight-medium">中項目</span>
                <v-text-field
                  v-model="selectedMediumCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  style="min-width: 120px"
                  class="bg-grey-lighten-4"
                ></v-text-field>
                <span class="text-body-2 font-weight-medium">小項目</span>
                <v-text-field
                  v-model="selectedMinorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  style="min-width: 100px"
                  class="bg-grey-lighten-4"
                ></v-text-field>
                <span class="text-body-2 font-weight-medium">低減対策</span>
                <v-text-field
                  v-model="mitigationDescription"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="flex: 1"
                ></v-text-field>
                <span class="text-body-2 font-weight-medium">低減値</span>
                <v-select
                  v-model="measureFeasibility"
                  :items="MEASURE_FEASIBILITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 80px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
              </div>
            </v-col>
          </v-row>
        </v-card>

        <!-- Master Data List -->
        <div class="mb-4">
          <h3 class="text-subtitle-1 font-weight-bold mb-2">マスタデータ一覧</h3>

          <v-alert v-if="filteredItems.length === 0" type="info" variant="tonal" density="compact">
            該当するマスターデータがありません
          </v-alert>

          <div v-else class="master-data-table-wrapper" style="max-height: 300px; overflow-y: auto">
            <table class="master-data-table">
              <thead>
                <tr>
                  <th class="col-select">選択</th>
                  <th class="col-major">大項目</th>
                  <th class="col-medium">中項目</th>
                  <th class="col-minor">小項目</th>
                  <th class="col-description">低減対策</th>
                  <th class="col-reduction">低減値</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="item in filteredItems"
                  :key="item.id"
                  :class="{ 'highlighted-row': highlightedRowId === item.id }"
                  @click="selectMasterDataRow(item)"
                >
                  <td class="td-select">
                    <v-btn
                      size="x-small"
                      variant="outlined"
                      color="black"
                      @click.stop="selectMasterDataRow(item)"
                      class="text-none"
                    >
                      選択
                    </v-btn>
                  </td>
                  <td class="td-major">{{ item.majorCategory }}</td>
                  <td class="td-medium">{{ item.mediumCategory }}</td>
                  <td class="td-minor">{{ item.minorCategory }}</td>
                  <td class="td-description">{{ item.mitigationDescription }}</td>
                  <td class="td-reduction">{{ item.measureFeasibility }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Footer Buttons -->
      <v-card-actions class="pa-4">
        <v-btn color="black" variant="elevated" @click="handleCheck" class="text-none">
          チェック
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn color="grey" variant="outlined" @click="handleBack" class="text-none"> 戻る </v-btn>
        <v-btn color="black" variant="elevated" @click="handleSetValue" class="text-none">
          設定
        </v-btn>
        <v-btn color="grey" variant="outlined" @click="handleClear" class="text-none">
          クリア
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/mitigation-selection-dialog.scss';
</style>
