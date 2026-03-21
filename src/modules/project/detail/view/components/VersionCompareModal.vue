<script setup lang="ts">
/**
 * REMOVED: UI-DLG-009 - Version Compare Modal (no longer used)
 * Side-by-side comparison of two project versions
 */
import { ref, computed } from 'vue'

interface ComparisonItem {
  fieldName: string
  version1Value: string
  version2Value: string
  isChanged: boolean
  changeType?: 'modified' | 'added' | 'removed'
}

interface Props {
  modelValue: boolean
  projectCode: string
  projectName: string
  fromVersion: number
  toVersion: number
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Mock comparison data
const comparisonData = computed<ComparisonItem[]>(() => {
  // In real app, fetch actual version data from API
  // For now, generate mock comparison based on version numbers

  const data: ComparisonItem[] = [
    {
      fieldName: '工事名称',
      version1Value: 'ABC工事',
      version2Value: 'ABC電気工事',
      isChanged: true,
      changeType: 'modified'
    },
    {
      fieldName: '客先',
      version1Value: 'X株式会社',
      version2Value: 'X株式会社',
      isChanged: false
    },
    {
      fieldName: '工事場所',
      version1Value: '東京都千代田区',
      version2Value: '東京都千代田区',
      isChanged: false
    },
    {
      fieldName: '工事期間',
      version1Value: '2025/12/01 ~ 2025/12/20',
      version2Value: '2025/12/01 ~ 2025/12/31',
      isChanged: true,
      changeType: 'modified'
    },
    {
      fieldName: '請負金額',
      version1Value: '¥10,000,000',
      version2Value: '¥15,000,000',
      isChanged: true,
      changeType: 'modified'
    },
    {
      fieldName: '営業担当',
      version1Value: '山田太郎',
      version2Value: '山田太郎',
      isChanged: false
    },
    {
      fieldName: '工事責任者',
      version1Value: '田中次郎',
      version2Value: '田中次郎',
      isChanged: false
    },
    {
      fieldName: '作業工程数',
      version1Value: '3件',
      version2Value: '4件',
      isChanged: true,
      changeType: 'modified'
    },
    {
      fieldName: '危険源数',
      version1Value: '5件',
      version2Value: '7件',
      isChanged: true,
      changeType: 'modified'
    },
    {
      fieldName: '低減対策数',
      version1Value: '5件',
      version2Value: '7件',
      isChanged: true,
      changeType: 'modified'
    }
  ]

  return data
})

// Change summary statistics
const changeSummary = computed(() => {
  const changed = comparisonData.value.filter(
    (item) => item.isChanged && item.changeType === 'modified'
  ).length
  const added = comparisonData.value.filter((item) => item.changeType === 'added').length
  const removed = comparisonData.value.filter((item) => item.changeType === 'removed').length

  return {
    changed,
    added,
    removed,
    total: changed + added + removed
  }
})

// Mock dates for versions
const version1Date = computed(() => {
  const baseDate = new Date(2025, 11, 1) // Dec 1, 2025
  baseDate.setDate(baseDate.getDate() + (props.fromVersion - 1) * 10)
  return baseDate.toLocaleDateString('ja-JP')
})

const version2Date = computed(() => {
  const baseDate = new Date(2025, 11, 1)
  baseDate.setDate(baseDate.getDate() + (props.toVersion - 1) * 10)
  return baseDate.toLocaleDateString('ja-JP')
})

const handleClose = () => {
  emit('update:modelValue', false)
}

// Get row class based on change type
const getRowClass = (item: ComparisonItem) => {
  if (!item.isChanged) return ''

  switch (item.changeType) {
    case 'modified':
      return 'changed-row'
    case 'added':
      return 'added-row'
    case 'removed':
      return 'removed-row'
    default:
      return ''
  }
}

// Get cell class for highlighting
const getCellClass = (item: ComparisonItem, column: 'v1' | 'v2') => {
  if (!item.isChanged) return ''

  if (item.changeType === 'modified') {
    return 'modified-cell'
  } else if (item.changeType === 'added' && column === 'v2') {
    return 'added-cell'
  } else if (item.changeType === 'removed' && column === 'v1') {
    return 'removed-cell'
  }

  return ''
}

const comparisonHeaders = [
  { title: '項目名', key: 'fieldName', width: '25%' },
  { title: `バージョン ${props.fromVersion}`, key: 'version1Value', width: '30%' },
  { title: `バージョン ${props.toVersion}`, key: 'version2Value', width: '30%' },
  { title: '変更', key: 'isChanged', width: '15%', align: 'center' as const }
]
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="1000px" persistent scrollable>
    <v-card>
      <!-- Header -->
      <v-card-title class="bg-black text-white pa-4">
        <div class="d-flex justify-space-between align-center">
          <span class="text-h6">バージョン比較: {{ projectCode }} {{ projectName }}</span>
          <v-btn icon="mdi-close" variant="text" color="white" @click="handleClose"></v-btn>
        </div>
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text class="pa-6">
        <!-- Comparison Header -->
        <v-card variant="outlined" class="pa-4 mb-4">
          <div class="d-flex justify-space-between align-center flex-wrap gap-3">
            <div>
              <div class="text-body-2 text-grey">比較元:</div>
              <div class="text-h6 font-weight-bold">
                バージョン {{ fromVersion }} ({{ version1Date }})
              </div>
            </div>
            <v-icon size="32" color="grey">mdi-arrow-right</v-icon>
            <div>
              <div class="text-body-2 text-grey">比較先:</div>
              <div class="text-h6 font-weight-bold">
                バージョン {{ toVersion }} ({{ version2Date }})
              </div>
            </div>
          </div>
        </v-card>

        <!-- Section 1: Change Summary -->
        <v-card variant="outlined" class="pa-4 mb-4">
          <h3 class="text-subtitle-1 font-weight-bold mb-3">変更サマリー</h3>
          <v-row dense>
            <v-col cols="12" md="4">
              <div class="text-center pa-3">
                <div class="text-h4 text-warning">{{ changeSummary.changed }}</div>
                <div class="text-body-2 text-grey">変更項目数</div>
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="text-center pa-3">
                <div class="text-h4 text-success">{{ changeSummary.added }}</div>
                <div class="text-body-2 text-grey">追加項目数</div>
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="text-center pa-3">
                <div class="text-h4 text-error">{{ changeSummary.removed }}</div>
                <div class="text-body-2 text-grey">削除項目数</div>
              </div>
            </v-col>
          </v-row>
        </v-card>

        <!-- Section 2: Side-by-Side Comparison Table -->
        <h3 class="text-subtitle-1 font-weight-bold mb-3">詳細比較</h3>
        <v-data-table
          :headers="comparisonHeaders"
          :items="comparisonData"
          item-value="fieldName"
          class="elevation-1 comparison-table"
          density="comfortable"
          :items-per-page="-1"
          hide-default-footer
        >
          <template v-slot:[`item.fieldName`]="{ item }">
            <div class="font-weight-medium">{{ item.fieldName }}</div>
          </template>

          <template v-slot:[`item.version1Value`]="{ item }">
            <div :class="getCellClass(item, 'v1')">
              <span :class="{ 'text-decoration-line-through': item.changeType === 'removed' }">
                {{ item.version1Value }}
              </span>
            </div>
          </template>

          <template v-slot:[`item.version2Value`]="{ item }">
            <div :class="getCellClass(item, 'v2')">
              {{ item.version2Value }}
            </div>
          </template>

          <template v-slot:[`item.isChanged`]="{ item }">
            <v-icon v-if="item.isChanged" color="warning" size="small"> mdi-check-circle </v-icon>
            <span v-else class="text-grey">—</span>
          </template>

          <template v-slot:body="{ items }">
            <tbody>
              <tr v-for="item in items" :key="item.fieldName" :class="getRowClass(item)">
                <td class="font-weight-medium">{{ item.fieldName }}</td>
                <td :class="getCellClass(item, 'v1')">
                  <span :class="{ 'text-decoration-line-through': item.changeType === 'removed' }">
                    {{ item.version1Value }}
                  </span>
                </td>
                <td :class="getCellClass(item, 'v2')">
                  {{ item.version2Value }}
                </td>
                <td class="text-center">
                  <v-icon v-if="item.isChanged" color="warning" size="small">
                    mdi-check-circle
                  </v-icon>
                  <span v-else class="text-grey">—</span>
                </td>
              </tr>
            </tbody>
          </template>
        </v-data-table>

        <!-- Legend -->
        <v-card variant="outlined" class="pa-3 mt-4">
          <div class="text-caption font-weight-bold mb-2">凡例:</div>
          <div class="d-flex gap-4 flex-wrap">
            <div class="d-flex align-center gap-2">
              <div class="legend-box modified-cell"></div>
              <span class="text-caption">変更項目</span>
            </div>
            <div class="d-flex align-center gap-2">
              <div class="legend-box added-cell"></div>
              <span class="text-caption">追加項目</span>
            </div>
            <div class="d-flex align-center gap-2">
              <div class="legend-box removed-cell"></div>
              <span class="text-caption">削除項目</span>
            </div>
          </div>
        </v-card>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Footer -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn color="grey" variant="outlined" @click="handleClose" class="text-none">
          閉じる
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/version-compare-modal.scss';
</style>
