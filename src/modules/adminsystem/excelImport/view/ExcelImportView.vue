<template>
  <div class="ui-071">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">Excelインポート</h1>
        <div class="text-body-2 text-grey-darken-1">
          種別を選択 → テンプレートDL → Excel読み込み → 検証プレビュー → 確認 → 取込
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="tonal" prepend-icon="mdi-arrow-left" @click="goBack">戻る</v-btn>
        <v-btn
          color="black"
          size="large"
          prepend-icon="mdi-check"
          :disabled="!canImport"
          @click="openConfirm"
        >
          確認（インポート）
        </v-btn>
      </div>
    </div>

    <v-row>
      <!-- LEFT: settings -->
      <v-col cols="12" md="4">
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold"> ① インポート種別 </v-card-title>
          <v-card-text>
            <v-select
              v-model="importType"
              :items="importTypeOptions"
              item-title="title"
              item-value="value"
              :label="`インポート種別（${importTypeOptions.length} types）`"
              variant="outlined"
              density="comfortable"
              clearable
            />
            <div class="text-caption text-grey-darken-1 mt-2">
              ※ 今は仮データ。後でAPIに繋げればOK。
            </div>
          </v-card-text>
        </v-card>

        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold"> ② テンプレート </v-card-title>
          <v-card-text>
            <v-btn
              block
              variant="outlined"
              prepend-icon="mdi-file-download"
              :disabled="!importType"
              @click="downloadTemplate"
            >
              テンプレートダウンロード
            </v-btn>

            <v-alert
              class="mt-3"
              type="info"
              variant="tonal"
              density="comfortable"
              title="テンプレート手順"
            >
              テンプレートDL → Excel入力 → Excel読み込み
            </v-alert>
          </v-card-text>
        </v-card>

        <v-card elevation="2">
          <v-card-title class="text-subtitle-1 font-weight-bold"> ③ Excel読み込み </v-card-title>
          <v-card-text>
            <v-file-input
              v-model="file"
              label="Excelファイル（.xlsx/.xls）"
              variant="outlined"
              density="comfortable"
              accept=".xlsx,.xls"
              show-size
              prepend-icon="mdi-file-excel"
              :disabled="!importType"
              @update:modelValue="onSelectFile"
              clearable
            />

            <div class="d-flex ga-2 mt-3">
              <v-btn
                variant="outlined"
                prepend-icon="mdi-magnify"
                :disabled="!file || !importType || isValidating"
                @click="validateFile"
              >
                検証（Validate）
              </v-btn>
              <v-btn variant="outlined" prepend-icon="mdi-refresh" @click="resetAll">
                リセット
              </v-btn>
            </div>

            <v-alert
              v-if="fileError"
              class="mt-3"
              type="error"
              variant="tonal"
              density="comfortable"
            >
              {{ fileError }}
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- RIGHT: preview -->
      <v-col cols="12" md="8">
        <v-card elevation="2">
          <v-card-title
            class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
          >
            ④ 検証プレビュー
            <v-chip size="small" variant="tonal">Validation Preview</v-chip>
          </v-card-title>
          <v-divider />

          <v-card-text>
            <div class="d-flex flex-wrap ga-2 mb-3">
              <v-chip v-if="validated" size="small" color="black" variant="tonal">
                検証完了
              </v-chip>
              <v-chip v-if="validated" size="small" variant="tonal">
                追加: {{ summary.added }} / 更新: {{ summary.updated }} / エラー:
                {{ summary.errors }}
              </v-chip>
              <v-chip v-if="importType" size="small" variant="tonal">
                Type: {{ importType }}
              </v-chip>
            </div>

            <v-skeleton-loader v-if="isValidating" type="table" />

            <template v-else>
              <v-alert
                v-if="!validated"
                type="info"
                variant="tonal"
                density="comfortable"
                title="プレビューはまだありません"
                class="mb-3"
              >
                ファイルを選択して「検証（Validate）」を押してください。
              </v-alert>

              <v-data-table
                v-else
                :headers="previewHeaders"
                :items="previewRows"
                density="comfortable"
                class="elevation-0"
                :items-per-page="10"
              >
                <template v-slot:[`item.result`]="{ item }">
                  <v-chip
                    size="small"
                    :color="item.result === 'OK' ? 'success' : 'error'"
                    variant="tonal"
                  >
                    {{ item.result }}
                  </v-chip>
                </template>
              </v-data-table>
            </template>

            <div class="d-flex justify-end ga-2 mt-4">
              <v-btn
                variant="outlined"
                prepend-icon="mdi-file-download"
                :disabled="!validated"
                @click="exportErrorCsv"
              >
                エラーCSV出力（仮）
              </v-btn>
              <v-btn
                color="black"
                size="large"
                prepend-icon="mdi-check"
                :disabled="!canImport"
                @click="openConfirm"
              >
                確認（インポート）
              </v-btn>
            </div>

            <v-alert
              v-if="importResult"
              class="mt-4"
              type="success"
              variant="tonal"
              density="comfortable"
              title="取込結果"
            >
              {{ importResult }}
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Confirm Dialog -->
    <v-dialog v-model="confirmDialog" max-width="560">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold"> インポート確認 </v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-2 mb-3">この内容でインポートしますか？</div>
          <ul class="text-body-2">
            <li>Type: {{ importType }}</li>
            <li>追加: {{ summary.added }}</li>
            <li>更新: {{ summary.updated }}</li>
            <li>エラー: {{ summary.errors }}</li>
          </ul>

          <v-alert
            v-if="summary.errors > 0"
            class="mt-3"
            type="warning"
            variant="tonal"
            density="comfortable"
          >
            エラーがあるためインポートできません（エラー0件が必要）。
          </v-alert>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="tonal" @click="confirmDialog = false">キャンセル</v-btn>
          <v-btn color="black" :disabled="summary.errors > 0" @click="doImport"> 実行 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { useExcelImportController } from '../controller/excelImport.controller'

const {
  // State
  importType,
  file,
  fileError,
  isValidating,
  validated,
  previewRows,
  summary,
  confirmDialog,
  importResult,

  // Options
  importTypeOptions,
  previewHeaders,

  // Computed
  canImport,

  // Methods
  resetAll,
  onSelectFile,
  downloadTemplate,
  goBack,
  validateFile,
  exportErrorCsv,
  openConfirm,
  doImport
} = useExcelImportController()
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/excel-import.scss';
</style>
