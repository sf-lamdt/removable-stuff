<template>
  <div class="ui-080">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">工事看板テンプレート管理</h1>
      <v-btn variant="tonal" prepend-icon="mdi-arrow-left" @click="goBack"> 戻る </v-btn>
    </div>

    <!-- Section 1: Current File -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-file-excel</v-icon>
        現在のファイル
      </v-card-title>
      <v-card-text class="pa-4">
        <v-row>
          <v-col cols="12" md="8">
            <div class="d-flex flex-column gap-2">
              <div class="text-body-1"><strong>ファイル名:</strong> {{ currentFile.filename }}</div>
              <div class="text-body-1">
                <strong>アップロード日:</strong> {{ formatDate(currentFile.uploaded_at) }}
              </div>
              <div class="text-body-1">
                <strong>アップロード者:</strong> {{ currentFile.uploaded_by }}
              </div>
              <div class="text-body-1">
                <strong>シート数:</strong> {{ currentFile.sheet_list.length }}枚
              </div>
            </div>
          </v-col>
          <v-col cols="12" md="4" class="d-flex align-end justify-end">
            <div class="d-flex gap-2">
              <v-btn variant="outlined" prepend-icon="mdi-download" @click="downloadCurrentFile">
                ダウンロード
              </v-btn>
              <v-btn color="black" prepend-icon="mdi-upload" @click="openUploadDialog">
                新規ファイル登録
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Section 2: Sheet Configuration (4 Tabs) -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-info text-white">
        <v-icon start>mdi-cog</v-icon>
        シート設定
      </v-card-title>
      <v-card-text class="pa-0">
        <v-tabs v-model="activeTab" bg-color="info">
          <v-tab
            v-for="reportType in REPORT_TYPES"
            :key="reportType.value"
            :value="reportType.value"
          >
            {{ reportType.label }}
          </v-tab>
        </v-tabs>

        <v-window v-model="activeTab">
          <v-window-item
            v-for="reportType in REPORT_TYPES"
            :key="reportType.value"
            :value="reportType.value"
          >
            <div class="pa-4">
              <v-data-table
                :headers="configHeaders"
                :items="currentTabConfigs.filter((c) => c.is_active)"
                density="comfortable"
                class="elevation-0"
                :items-per-page="10"
              >
                <template v-slot:[`item.sheets`]="{ item }">
                  <div class="d-flex flex-wrap gap-1">
                    <v-chip
                      v-for="sheet in item.sheets"
                      :key="sheet"
                      size="small"
                      variant="outlined"
                      color="primary"
                    >
                      {{ sheet }}
                    </v-chip>
                  </div>
                </template>

                <template v-slot:[`item.actions`]="{ item }">
                  <div class="d-flex ga-2 justify-end">
                    <v-btn
                      size="small"
                      variant="outlined"
                      prepend-icon="mdi-pencil"
                      @click.stop="openEditOption(item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      variant="outlined"
                      color="error"
                      prepend-icon="mdi-delete"
                      @click.stop="askDeleteOption(item)"
                    >
                      削除
                    </v-btn>
                  </div>
                </template>

                <template v-slot:bottom>
                  <div class="d-flex justify-end pa-2">
                    <v-btn color="black" prepend-icon="mdi-plus" @click="openAddOption">
                      追加
                    </v-btn>
                  </div>
                </template>
              </v-data-table>
            </div>
          </v-window-item>
        </v-window>
      </v-card-text>
    </v-card>

    <!-- Section 3: Upload History -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-success text-white">
        <v-icon start>mdi-history</v-icon>
        アップロード履歴
      </v-card-title>
      <v-card-text class="pa-0">
        <v-table>
          <thead>
            <tr>
              <th style="width: 25%">日時</th>
              <th style="width: 40%">ファイル名</th>
              <th style="width: 20%">操作者</th>
              <th style="width: 15%">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="history in uploadHistory" :key="history.id">
              <td>{{ formatDate(history.uploaded_at) }}</td>
              <td>{{ history.filename }}</td>
              <td>{{ history.uploaded_by }}</td>
              <td>
                <v-btn
                  size="small"
                  variant="text"
                  prepend-icon="mdi-download"
                  @click="downloadHistoryFile(history)"
                >
                  DL
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>

    <!-- Dialog: Upload New File -->
    <v-dialog v-model="showUploadDialog" max-width="600" persistent>
      <v-card>
        <v-card-title
          class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
        >
          新規ファイル登録
          <v-btn icon="mdi-close" variant="text" @click="showUploadDialog = false" />
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-file-input
            v-model="uploadFile"
            label="Excelファイル（.xlsx / .xls）*"
            variant="outlined"
            density="comfortable"
            accept=".xlsx,.xls"
            show-size
            required
            @update:model-value="validateUploadFile"
          />

          <v-alert
            v-if="uploadError"
            type="error"
            variant="tonal"
            density="comfortable"
            class="mt-2"
          >
            {{ uploadError }}
          </v-alert>

          <v-alert type="info" variant="tonal" density="comfortable" class="mt-4">
            <div class="text-body-2">
              <strong>ファイル要件:</strong><br />
              • 形式: Excel (.xlsx, .xls) のみ<br />
              • 最大サイズ: 15MB<br />
              • 必須シート: Data_Sheet（システムデータ用）<br />
              • 既存の設定で参照されているシートが存在しない場合、警告が表示されます
            </div>
          </v-alert>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="showUploadDialog = false">キャンセル</v-btn>
          <v-btn
            color="black"
            :disabled="!canUpload"
            :loading="isUploading"
            @click="handleFileUpload"
          >
            アップロード
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Dialog: Edit Option -->
    <v-dialog v-model="showEditOptionDialog" max-width="720" persistent>
      <v-card>
        <v-card-title
          class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
        >
          {{ isEditMode ? 'オプション編集' : 'オプション追加' }}
          <v-btn icon="mdi-close" variant="text" @click="showEditOptionDialog = false" />
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-text-field
            v-model="optionForm.option_name"
            label="オプション名 *"
            variant="outlined"
            density="comfortable"
            required
            class="mb-4"
          />

          <div class="text-body-2 font-weight-bold mb-2">対応シート: (複数選択可)</div>
          <v-card variant="outlined" class="pa-3" style="max-height: 400px; overflow-y: auto">
            <v-checkbox
              v-for="sheet in availableSheets"
              :key="sheet"
              v-model="optionForm.sheets"
              :value="sheet"
              :label="sheet"
              density="comfortable"
              hide-details
              class="mb-1"
            />
          </v-card>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="showEditOptionDialog = false">キャンセル</v-btn>
          <v-btn
            color="black"
            :disabled="!canSaveOption"
            :loading="isSavingOption"
            @click="saveOption"
          >
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Dialog: Delete Confirmation -->
    <v-dialog v-model="showDeleteDialog" max-width="520" persistent>
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">削除確認</v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-1 mb-2">
            オプション「<b>{{ deletingConfig?.option_name }}</b
            >」を削除しますか？
          </div>
          <div class="text-caption text-grey-darken-1">
            ※ ソフト削除（監査証跡を保持）<br />
            ※ 削除されたオプションは出力時に選択できません
          </div>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="showDeleteDialog = false">キャンセル</v-btn>
          <v-btn color="error" @click="confirmDeleteOption">削除</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { useProjectSignboardController } from '../controller/controller'

const {
  // Navigation
  goBack,

  // Current File
  currentFile,
  availableSheets,
  formatDate,

  // Upload
  showUploadDialog,
  uploadFile,
  uploadError,
  isUploading,
  canUpload,
  openUploadDialog,
  validateUploadFile,
  handleFileUpload,
  downloadCurrentFile,

  // Upload History
  uploadHistory,
  downloadHistoryFile,

  // Report Config
  activeTab,
  currentTabConfigs,
  REPORT_TYPES,

  // Edit Option
  showEditOptionDialog,
  isEditMode,
  optionForm,
  canSaveOption,
  isSavingOption,
  openAddOption,
  openEditOption,
  saveOption,

  // Delete Option
  showDeleteDialog,
  deletingConfig,
  askDeleteOption,
  confirmDeleteOption,

  // Snackbar
  snackbar,
  snackText
} = useProjectSignboardController()

// Table headers for config table
const configHeaders = [
  { title: 'オプション名', key: 'option_name', width: '40%' },
  { title: '対応シート', key: 'sheets', width: '45%' },
  { title: '操作', key: 'actions', sortable: false, align: 'end', width: '15%' }
] as const
</script>

<style scoped lang="scss">
@use '@/assets/project/project-signboard-view.scss';
</style>
