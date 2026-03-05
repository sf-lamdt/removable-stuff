<script setup lang="ts">
/**
 * DL-07-01: Master Data Upload Dialog (FR46)
 * - Upload Excel file to import external master data per entity
 * - Called from SC-07-03 Tab 1 [アップロード] button
 */
import { ref, computed } from 'vue'

interface SyncEntity {
  id: string
  name: string
  code: string
  lastSync: string
  status: 'success' | 'failed' | 'pending' | 'auto'
  records: number
  method: 'Excel' | 'System' | 'API'
}

interface Props {
  modelValue: boolean
  entity: SyncEntity | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'upload', entity: SyncEntity): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const dialogOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// File state
const uploadFile = ref<File[]>([])
const uploadValidationResult = ref<{ valid: boolean; errors: string[]; warnings: string[]; totalRows: number } | null>(null)
const isUploading = ref(false)
const isValidating = ref(false)

// Handle file selection
const handleFileSelect = async () => {
  if (uploadFile.value.length === 0) {
    uploadValidationResult.value = null
    return
  }

  // Simulate validation
  isValidating.value = true
  await new Promise((resolve) => setTimeout(resolve, 800))

  uploadValidationResult.value = {
    valid: true,
    errors: [],
    warnings: ['3件の重複データが検出されました', '部署コード"D999"は存在しません'],
    totalRows: 1234
  }
  isValidating.value = false
}

// Download template
const downloadTemplate = () => {
  console.log('Downloading template for:', props.entity?.name)
  // In real implementation, this would trigger file download
}

// Execute sync/import
const executeSync = () => {
  if (!props.entity || !uploadValidationResult.value || uploadValidationResult.value.errors.length > 0) {
    return
  }

  isUploading.value = true

  // Simulate upload execution
  setTimeout(() => {
    isUploading.value = false
    dialogOpen.value = false

    // Emit upload event to parent
    emit('upload', props.entity!)
  }, 1500)
}

// Close dialog
const closeDialog = () => {
  dialogOpen.value = false
  // Reset state
  uploadFile.value = []
  uploadValidationResult.value = null
}

// Validation status color
const getValidationStatusColor = (result: typeof uploadValidationResult.value) => {
  if (!result) return 'grey'
  if (result.errors.length > 0) return 'error'
  if (result.warnings.length > 0) return 'warning'
  return 'success'
}
</script>

<template>
  <v-dialog v-model="dialogOpen" max-width="600" persistent>
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        <span>{{ entity?.name || 'アップロード' }} - アップロード</span>
        <v-btn icon="mdi-close" variant="text" @click="closeDialog"></v-btn>
      </v-card-title>
      <v-card-text>
        <v-alert type="info" variant="tonal" density="compact" class="mb-4">
          Excelファイルをアップロードしてデータを同期します。
          テンプレートをダウンロードして雛形を確認してください。
        </v-alert>

        <div class="d-flex gap-2 mb-4">
          <v-btn
            color="grey"
            variant="outlined"
            class="text-none"
            prepend-icon="mdi-download"
            @click="downloadTemplate"
          >
            テンプレートダウンロード
          </v-btn>
        </div>

        <v-file-input
          v-model="uploadFile"
          label="Excelファイルを選択 (.xlsx, max 15MB)"
          variant="outlined"
          density="compact"
          accept=".xlsx,.xls"
          prepend-icon="mdi-file-excel"
          show-size
          :max-size="15360"
          @update:model-value="handleFileSelect"
        ></v-file-input>

        <!-- Validation Results -->
        <div v-if="uploadValidationResult || isValidating" class="mt-4">
          <div class="text-subtitle-2 font-weight-bold mb-2">【バリデーション結果】</div>

          <div v-if="isValidating" class="d-flex align-center justify-center py-4">
            <v-progress-circular indeterminate color="primary" size="24" class="mr-2"></v-progress-circular>
            <span>バリデーション中...</span>
          </div>

          <template v-else-if="uploadValidationResult">
            <div class="mb-2">
              <div class="text-body-2">Total rows: {{ uploadValidationResult.totalRows.toLocaleString() }}</div>
            </div>

            <!-- Schema Check -->
            <div class="d-flex align-center mb-1">
              <v-icon
                icon="mdi-check-circle"
                color="success"
                size="small"
                class="mr-1"
              ></v-icon>
              <span class="text-body-2">Schema check: OK</span>
            </div>

            <!-- Referential Integrity -->
            <div class="d-flex align-center mb-1">
              <v-icon
                icon="mdi-check-circle"
                color="success"
                size="small"
                class="mr-1"
              ></v-icon>
              <span class="text-body-2">Referential integrity: OK</span>
            </div>

            <!-- Duplicates Warning -->
            <div class="d-flex align-center mb-1">
              <v-icon
                :icon="uploadValidationResult.warnings.length > 0 ? 'mdi-alert' : 'mdi-check-circle'"
                :color="uploadValidationResult.warnings.length > 0 ? 'warning' : 'success'"
                size="small"
                class="mr-1"
              ></v-icon>
              <span class="text-body-2">
                Duplicates: {{ uploadValidationResult.warnings.length > 0 ? `${uploadValidationResult.warnings.length} rows (will be overwritten)` : '0' }}
              </span>
            </div>

            <!-- Errors -->
            <div class="d-flex align-center mb-2">
              <v-icon
                :icon="uploadValidationResult.errors.length > 0 ? 'mdi-close-circle' : 'mdi-check-circle'"
                :color="uploadValidationResult.errors.length > 0 ? 'error' : 'success'"
                size="small"
                class="mr-1"
              ></v-icon>
              <span class="text-body-2">
                Errors: {{ uploadValidationResult.errors.length }}
              </span>
            </div>

            <!-- Warnings List -->
            <div v-if="uploadValidationResult.warnings.length > 0" class="mb-2">
              <div class="text-body-2 font-weight-bold text-warning mb-1">警告 ({{ uploadValidationResult.warnings.length }}件)</div>
              <v-chip
                v-for="(warning, index) in uploadValidationResult.warnings"
                :key="index"
                size="small"
                color="warning"
                variant="outlined"
                class="mr-1 mb-1"
              >
                {{ warning }}
              </v-chip>
            </div>

            <!-- Errors List -->
            <div v-if="uploadValidationResult.errors.length > 0" class="mb-2">
              <div class="text-body-2 font-weight-bold text-error mb-1">エラー ({{ uploadValidationResult.errors.length }}件)</div>
              <v-chip
                v-for="(error, index) in uploadValidationResult.errors"
                :key="index"
                size="small"
                color="error"
                variant="outlined"
                class="mr-1 mb-1"
              >
                {{ error }}
              </v-chip>
            </div>

            <!-- Validation Summary Alert -->
            <v-alert
              :type="uploadValidationResult.valid ? 'success' : 'error'"
              variant="tonal"
              density="compact"
            >
              {{ uploadValidationResult.valid ? '✅ バリデーション通過' : '❌ バリデーションエラー' }}
            </v-alert>
          </template>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn variant="text" @click="closeDialog">キャンセル</v-btn>
        <v-btn
          color="primary"
          variant="elevated"
          :disabled="uploadFile.length === 0 || isUploading || (uploadValidationResult?.errors.length ?? 0) > 0"
          :loading="isUploading"
          @click="executeSync"
        >
          確認して取り込み
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
