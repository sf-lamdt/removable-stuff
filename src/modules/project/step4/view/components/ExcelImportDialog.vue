<script setup lang="ts">
/**
 * Excel Import Dialog Component
 * P-08-03: File Import/Export Pattern (formerly PAT-011)
 * Updated for new form-based structure
 */
import { ref, computed } from 'vue'
import type { PreconditionRow } from '../../entities/entities'
import { getSectionConfig, getSubcategoryLabel } from '../../consts/step4.constants'

interface Props {
  modelValue: boolean
  previewData: PreconditionRow[]
  isImporting: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const fileInput = ref<HTMLInputElement>()

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    // Emit file to parent for processing
    // Note: This is simplified - in real app, emit file for upload
    console.log('File selected:', file.name)
  }
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

// Get section title for display
const getSectionTitle = (row: PreconditionRow): string => {
  return getSectionConfig(row.section).title
}

// Get subcategory label for display
const getSubcategoryDisplay = (row: PreconditionRow): string => {
  if (!row.subcategory) return ''
  return getSubcategoryLabel(row.section, row.subcategory)
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="800px" persistent>
    <v-card>
      <v-card-title class="bg-primary text-white">
        <div class="d-flex justify-space-between align-center">
          <span><v-icon start>mdi-file-excel</v-icon>Excel読み込み</span>
          <v-btn icon="mdi-close" variant="text" color="white" @click="emit('cancel')"></v-btn>
        </div>
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text class="pa-6">
        <!-- File Upload Section -->
        <div v-if="!previewData.length" class="text-center pa-8">
          <v-icon size="80" color="black">mdi-cloud-upload</v-icon>
          <h3 class="text-h6 mt-4 mb-2">Excelファイルを選択</h3>
          <p class="text-body-2 text-grey-darken-1 mb-4">RA前提条件のデータをインポートします</p>

          <input
            ref="fileInput"
            type="file"
            accept=".xlsx,.xls,.csv"
            style="display: none"
            @change="handleFileSelect"
          />

          <v-btn
            color="black"
            variant="elevated"
            size="large"
            @click="triggerFileInput"
            class="text-none"
          >
            <v-icon start>mdi-file-upload</v-icon>
            ファイルを選択
          </v-btn>

          <v-alert type="info" variant="tonal" density="compact" class="mt-4 text-left">
            <strong>対応形式:</strong> .xlsx, .xls, .csv<br />
            <strong>最大サイズ:</strong> 5MB
          </v-alert>
        </div>

        <!-- Preview Section -->
        <div v-else>
          <v-alert type="success" variant="tonal" density="compact" class="mb-4">
            <v-icon start>mdi-check-circle</v-icon>
            {{ previewData.length }}件のデータを読み込みました
          </v-alert>

          <h4 class="text-subtitle-1 font-weight-bold mb-2">プレビュー</h4>

          <!-- Preview Table -->
          <v-table density="compact" class="border">
            <thead>
              <tr>
                <th>セクション</th>
                <th>サブカテゴリ</th>
                <th>注意事項等</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in previewData" :key="row.id">
                <td>{{ getSectionTitle(row) }}</td>
                <td>{{ getSubcategoryDisplay(row) }}</td>
                <td>{{ row.notes }}</td>
              </tr>
            </tbody>
          </v-table>
        </div>

        <!-- Loading Indicator -->
        <div v-if="isImporting" class="text-center pa-8">
          <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
          <p class="mt-4 text-body-1">ファイルを読み込み中...</p>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions class="pa-4">
        <v-btn color="default" variant="outlined" @click="emit('cancel')" class="text-none">
          キャンセル
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          v-if="previewData.length"
          color="black"
          variant="elevated"
          :disabled="isImporting"
          @click="emit('confirm')"
          class="text-none"
        >
          <v-icon start>mdi-check</v-icon>
          インポート
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/excel-import-dialog.scss';
</style>
