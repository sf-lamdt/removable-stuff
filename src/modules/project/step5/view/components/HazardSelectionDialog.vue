<script setup lang="ts">
/**
 * UI-DLG-005: Hazard Selection Popup (FR8)
 * Modal for selecting hazards or mitigation measures from master data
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
  selectionType: 'hazard' | 'mitigation' // 危険源 or 低減対策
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

  if (props.selectionType === 'hazard') {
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
  } else {
    // 低減対策モード: カテゴリ + 対策内容でフィルタ
    if (selectedMajorCategory.value) {
      items = items.filter((item) => item.majorCategory === selectedMajorCategory.value)
    }

    if (hazardDescription.value.trim()) {
      const searchTerm = hazardDescription.value.trim().toLowerCase()
      items = items.filter((item) =>
        item.mitigationDescription.toLowerCase().includes(searchTerm)
      )
    }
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
  if (props.selectionType === 'hazard') {
    if (!selectedMajorCategory.value || !selectedMediumCategory.value || !hazardDescription.value) {
      alert('大項目、中項目、危険・有害要因を入力してください')
      return
    }
    if (!severity.value || !probability.value) {
      alert('災害程度と可能性を選択してください')
      return
    }
  } else {
    if (!hazardDescription.value) {
      alert('対策内容を入力してください')
      return
    }
  }

  alert('✓ 入力内容は正常です')
}

const handleSetValue = () => {
  // Apply selection and close
  if (props.selectionType === 'hazard') {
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
  } else {
    if (!hazardDescription.value) {
      alert('対策内容を入力してください')
      return
    }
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
    mitigationDescription: props.selectionType === 'mitigation' ? hazardDescription.value : '',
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
  selectedMajorCategory.value = item.majorCategory
  selectedMediumCategory.value = item.mediumCategory
  selectedMinorCategory.value = item.minorCategory

  if (props.selectionType === 'hazard') {
    hazardDescription.value = item.hazardDescription
    severity.value = item.severity
    probability.value = item.probability
  } else {
    hazardDescription.value = item.mitigationDescription
  }
}

const dialogTitle = computed(() => {
  return props.selectionType === 'hazard' ? '危険・有害要因の選択' : '低減対策の選択'
})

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
            variant="outlined"
            density="compact"
            hide-details
          ></v-text-field>
        </div>

        <!-- Filter & Entry Section -->
        <v-card variant="outlined" class="mb-4 pa-3">
          <v-row dense>
            <!-- 危険源モード: 大項目 > 中項目 > 小項目 + 危険・有害要因 -->
            <v-col v-if="selectionType === 'hazard'" cols="12">
              <div class="d-flex ga-2 align-center">
                <span class="text-body-2 font-weight-medium">大項目</span>
                <v-select
                  v-model="selectedMajorCategory"
                  :items="majorCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 120px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
                <span class="text-body-2 font-weight-medium">中項目</span>
                <v-select
                  v-model="selectedMediumCategory"
                  :items="mediumCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="!selectedMajorCategory"
                  style="min-width: 150px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
                <span class="text-body-2 font-weight-medium">小項目</span>
                <v-select
                  v-model="selectedMinorCategory"
                  :items="minorCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="!selectedMediumCategory"
                  style="min-width: 120px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
                <span class="text-body-2 font-weight-medium">危険・有害要因</span>
                <v-text-field
                  v-model="hazardDescription"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="flex: 1"
                ></v-text-field>
              </div>
            </v-col>

            <!-- 低減対策モード: カテゴリ + 対策内容 -->
            <v-col v-else cols="12">
              <div class="d-flex ga-2 align-center">
                <span class="text-body-2 font-weight-medium">カテゴリ</span>
                <v-select
                  v-model="selectedMajorCategory"
                  :items="majorCategories"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="min-width: 150px"
                  prepend-inner-icon="mdi-chevron-down"
                ></v-select>
                <span class="text-body-2 font-weight-medium">対策内容</span>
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

          <!-- 災害程度/可能性 (危険源モードのみ) -->
          <v-row v-if="selectionType === 'hazard'" dense class="mt-2">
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
                <!-- 危険源モードのヘッダー -->
                <tr v-if="selectionType === 'hazard'">
                  <th class="col-select">選択</th>
                  <th class="col-major">大項目</th>
                  <th class="col-medium">中項目</th>
                  <th class="col-minor">小項目</th>
                  <th class="col-description">危険・有害要因</th>
                  <th class="col-severity">災害</th>
                  <th class="col-prob">可能</th>
                  <th class="col-flag">協会</th>
                </tr>
                <!-- 低減対策モードのヘッダー -->
                <tr v-else>
                  <th class="col-select">選択</th>
                  <th class="col-code">コード</th>
                  <th class="col-category">カテゴリ</th>
                  <th class="col-description">対策内容</th>
                  <th class="col-reduction">削減ポイント</th>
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

                  <!-- 危険源モード行 -->
                  <template v-if="selectionType === 'hazard'">
                    <td class="td-major">{{ item.majorCategory }}</td>
                    <td class="td-medium">{{ item.mediumCategory }}</td>
                    <td class="td-minor">{{ item.minorCategory }}</td>
                    <td class="td-description">{{ item.hazardDescription }}</td>
                    <td class="td-severity">{{ item.severity }}</td>
                    <td class="td-prob">{{ item.probability }}</td>
                    <td class="td-flag">{{ item.severity >= 10 ? '1' : '' }}</td>
                  </template>

                  <!-- 低減対策モード行 -->
                  <template v-else>
                    <td class="td-code">{{ item.id }}</td>
                    <td class="td-category">{{ item.majorCategory }}</td>
                    <td class="td-description">{{ item.mitigationDescription }}</td>
                    <td class="td-reduction">{{ item.estimate }}</td>
                  </template>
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
