<script setup lang="ts">
/**
 * DL-03-05: Hazard Selection Popup (formerly UI-DLG-005)
 * Modal for selecting hazards from master data (D.15)
 */
import { ref, computed, watch } from 'vue'
import type { MasterDataItem } from '../../entities/entities'
import {
  MASTER_DATA_ITEMS,
  MASTER_DATA_CATEGORIES,
  SEVERITY_SCALE,
  PROBABILITY_SCALE
} from '../../consts/step5.constants'

interface Props {
  modelValue: boolean
  currentValue?: string // 現在値 - current selected value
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
const hazardDescription = ref<string>('')
const severity = ref<number | null>(null)
const probability = ref<number | null>(null)

// Master data list selection
const highlightedRowId = ref<string | null>(null)

const majorCategories = computed(() => Object.keys(MASTER_DATA_CATEGORIES))

const mediumCategories = computed(() => {
  if (!selectedMajorCategory.value) return []
  return (
    MASTER_DATA_CATEGORIES[selectedMajorCategory.value as keyof typeof MASTER_DATA_CATEGORIES] || []
  )
})

const minorCategories = computed(() => {
  // Get unique minor categories based on selected filters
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

const filteredItems = computed(() => {
  let items = MASTER_DATA_ITEMS

  // 危険源モード: 大項目 > 中項目 > 小項目 + 危険・有害要因 + 災害程度/可能性でフィルタ
  if (selectedMajorCategory.value) {
    items = items.filter((item) => item.majorCategory === selectedMajorCategory.value)
  }

  if (selectedMediumCategory.value) {
    items = items.filter((item) => item.mediumCategory === selectedMediumCategory.value)
  }

  if (selectedMinorCategory.value) {
    items = items.filter((item) => item.minorCategory === selectedMinorCategory.value)
  }

  if (hazardDescription.value.trim()) {
    const searchTerm = hazardDescription.value.trim().toLowerCase()
    items = items.filter((item) => item.hazardDescription.toLowerCase().includes(searchTerm))
  }

  if (severity.value !== null) {
    items = items.filter((item) => item.severity === severity.value)
  }

  if (probability.value !== null) {
    items = items.filter((item) => item.probability === probability.value)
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
  if (!selectedMajorCategory.value || !selectedMediumCategory.value || !hazardDescription.value) {
    alert('大項目、中項目、危険・有害要因を入力してください')
    return
  }
  if (!severity.value || !probability.value) {
    alert('災害程度と可能性を選択してください')
    return
  }

  alert('✓ 入力内容は正常です')
}

const handleSetValue = () => {
  // Apply selection and close
  if (
    !selectedMajorCategory.value ||
    !selectedMediumCategory.value ||
    !hazardDescription.value ||
    !severity.value ||
    !probability.value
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
    hazardDescription: hazardDescription.value,
    severity: severity.value || 0,
    probability: probability.value || 0,
    mitigationDescription: '',
    severityAfter: 0,
    estimate: 0,
    measureFeasibility: 0
  }

  emit('confirm', item)
  handleClose()
}

const resetSelection = () => {
  selectedMajorCategory.value = ''
  selectedMediumCategory.value = ''
  selectedMinorCategory.value = ''
  hazardDescription.value = ''
  severity.value = null
  probability.value = null
  highlightedRowId.value = null
  currentValueLabel.value = props.currentValue || ''
}

const selectMasterDataRow = (item: MasterDataItem) => {
  highlightedRowId.value = item.id

  // Populate top section with selected row data
  // Categories are read-only after selection
  selectedMajorCategory.value = item.majorCategory
  selectedMediumCategory.value = item.mediumCategory
  selectedMinorCategory.value = item.minorCategory

  // 危険源モード: 危険・有害要因 + 災害程度 + 可能性
  hazardDescription.value = item.hazardDescription
  severity.value = item.severity
  probability.value = item.probability
}

const dialogTitle = '危険・有害要因の選択'

const currentValueLabel = ref(props.currentValue || '')
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="1200px" persistent scrollable>
    <v-card class="hazard-selection-dialog">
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
            variant="plain"
            density="compact"
            hide-details
            readonly
            class="current-value-label"
          ></v-text-field>
        </div>

        <!-- Filter & Entry Section -->
        <v-card variant="outlined" class="mb-4 pa-3">
          <v-row dense>
            <!-- 危険源: 大項目 > 中項目 > 小項目 + 危険・有害要因 -->
            <!-- 大中小項目: editable (popup selection or manual input) -->
            <v-col cols="12">
              <div class="d-flex ga-2 align-center">
                <span class="text-body-2 font-weight-medium">大項目</span>
                <v-combobox
                  v-model="selectedMajorCategory"
                  :items="majorCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 120px"
                  prepend-inner-icon="mdi-chevron-down"
                  placeholder="入力または選択"
                ></v-combobox>
                <span class="text-body-2 font-weight-medium">中項目</span>
                <v-combobox
                  v-model="selectedMediumCategory"
                  :items="mediumCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="!selectedMajorCategory"
                  style="min-width: 150px"
                  prepend-inner-icon="mdi-chevron-down"
                  placeholder="入力または選択"
                ></v-combobox>
                <span class="text-body-2 font-weight-medium">小項目</span>
                <v-combobox
                  v-model="selectedMinorCategory"
                  :items="minorCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="!selectedMediumCategory"
                  style="min-width: 120px"
                  prepend-inner-icon="mdi-chevron-down"
                  placeholder="入力または選択"
                ></v-combobox>
                <span class="text-body-2 font-weight-medium">どんな危険・有害要因があるか</span>
                <v-text-field
                  v-model="hazardDescription"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="flex: 1"
                ></v-text-field>
              </div>
            </v-col>
          </v-row>

          <!-- 災害程度/可能性 -->
          <v-row dense class="mt-2">
            <v-col cols="12">
              <div class="d-flex ga-2 align-center">
                <span class="text-body-2 font-weight-medium">災害程度</span>
                <v-select
                  v-model="severity"
                  :items="SEVERITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 100px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
                <span class="text-body-2 font-weight-medium">可能性</span>
                <v-select
                  v-model="probability"
                  :items="PROBABILITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 100px"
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
                  <th class="col-description">どんな危険・有害要因があるか</th>
                  <th class="col-severity">災害程度</th>
                  <th class="col-prob">可能性</th>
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
                  <td class="td-description">{{ item.hazardDescription }}</td>
                  <td class="td-severity">{{ item.severity }}</td>
                  <td class="td-prob">{{ item.probability }}</td>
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
@use '@/assets/project/hazard-selection-dialog.scss';
</style>
