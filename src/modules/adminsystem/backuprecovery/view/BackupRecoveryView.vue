<template>
  <div class="ui-064">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">バックアップ・復元</h1>
        <div class="text-body-2 text-grey-darken-1">
          最終バックアップ確認 / 手動実行 / 履歴から復元
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="tonal" prepend-icon="mdi-arrow-left" @click="goBack">戻る</v-btn>
        <v-btn
          color="black"
          prepend-icon="mdi-database-arrow-up"
          :loading="isBackingUp"
          @click="openBackupConfirm"
        >
          バックアップ実行
        </v-btn>
      </div>
    </div>

    <v-row>
      <v-col cols="12" md="4">
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold">① 最終バックアップ</v-card-title>
          <v-card-text>
            <div class="d-flex align-center justify-space-between mb-2">
              <span class="text-body-2 text-grey-darken-1">日時</span>
              <span class="text-body-2 font-weight-medium">{{ lastBackup.date }}</span>
            </div>

            <div class="d-flex align-center justify-space-between mb-2">
              <span class="text-body-2 text-grey-darken-1">サイズ</span>
              <span class="text-body-2 font-weight-medium">{{ lastBackup.sizeMB }} MB</span>
            </div>

            <div class="d-flex align-center justify-space-between">
              <span class="text-body-2 text-grey-darken-1">状態</span>
              <v-chip size="small" :color="statusColor(lastBackup.status)" variant="tonal">
                {{ statusText(lastBackup.status) }}
              </v-chip>
            </div>

            <v-alert class="mt-3" type="info" variant="tonal" density="comfortable" title="メモ">
              定期バックアップが失敗した場合は手動実行してください。
            </v-alert>
          </v-card-text>
        </v-card>

        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold">② 次回スケジュール</v-card-title>
          <v-card-text>
            <div class="d-flex align-center justify-space-between mb-2">
              <span class="text-body-2 text-grey-darken-1">次回</span>
              <span class="text-body-2 font-weight-medium">{{ nextBackup.date }}</span>
            </div>
            <div class="d-flex align-center justify-space-between">
              <span class="text-body-2 text-grey-darken-1">ルール</span>
              <span class="text-body-2 font-weight-medium">{{ nextBackup.ruleText }}</span>
            </div>
          </v-card-text>
        </v-card>

        <v-card elevation="2">
          <v-card-title class="text-subtitle-1 font-weight-bold">③ 手動バックアップ</v-card-title>
          <v-card-text>
            <v-btn
              block
              color="black"
              prepend-icon="mdi-database-arrow-up"
              :loading="isBackingUp"
              @click="openBackupConfirm"
            >
              バックアップ実行
            </v-btn>
            <div class="text-caption text-grey-darken-1 mt-2">
              ※ 現在はモック動作（後でAPI接続）
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card elevation="2">
          <v-card-title
            class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
          >
            ④ バックアップ履歴
            <v-chip size="small" variant="tonal">Backup History</v-chip>
          </v-card-title>
          <v-divider />

          <v-card-text>
            <v-skeleton-loader v-if="loadingHistory" type="table" />

            <v-data-table
              v-else
              :headers="backupHistoryHeaders"
              :items="history"
              :items-per-page="10"
              density="comfortable"
              class="elevation-0"
            >
              <template v-slot:[`item.status`]="{ value }">
                <v-chip size="small" :color="statusColor(value)" variant="tonal">
                  {{ statusText(value) }}
                </v-chip>
              </template>

              <template v-slot:[`item.sizeMB`]="{ value }">
                <span>{{ Number(value).toFixed(1) }}</span>
              </template>

              <template v-slot:[`item.actions`]="{ item }">
                <div class="d-flex ga-2 justify-end">
                  <v-btn
                    size="small"
                    variant="outlined"
                    prepend-icon="mdi-database-arrow-down"
                    :disabled="rowOf(item).status !== 'SUCCESS' || isRestoring"
                    @click="openRestoreConfirm(rowOf(item))"
                  >
                    復元
                  </v-btn>
                </div>
              </template>
            </v-data-table>

            <v-alert
              v-if="resultMessage"
              class="mt-4"
              type="success"
              variant="tonal"
              density="comfortable"
              title="結果"
            >
              {{ resultMessage }}
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="backupConfirmOpen" max-width="560">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">バックアップ実行確認</v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-2 mb-3">バックアップを実行しますか？</div>
          <v-alert type="info" variant="tonal" density="comfortable">
            実行中は画面を閉じてもバックアップ処理（想定）は継続します。
          </v-alert>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="tonal" @click="backupConfirmOpen = false">キャンセル</v-btn>
          <v-btn color="black" :loading="isBackingUp" @click="doBackup">実行</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="restoreConfirmOpen" max-width="640">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">復元確認</v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-2 mb-3">
            選択したバックアップから復元します。理由を入力してください（必須）。
          </div>

          <v-card variant="outlined" class="mb-3">
            <v-card-text>
              <div class="d-flex align-center justify-space-between mb-2">
                <span class="text-body-2 text-grey-darken-1">バックアップ日時</span>
                <span class="text-body-2 font-weight-medium">{{ selectedRow?.createdAt }}</span>
              </div>
              <div class="d-flex align-center justify-space-between mb-2">
                <span class="text-body-2 text-grey-darken-1">サイズ</span>
                <span class="text-body-2 font-weight-medium">{{ selectedRow?.sizeMB }} MB</span>
              </div>
              <div class="d-flex align-center justify-space-between">
                <span class="text-body-2 text-grey-darken-1">状態</span>
                <v-chip
                  size="small"
                  :color="statusColor(selectedRow?.status || 'SUCCESS')"
                  variant="tonal"
                >
                  {{ statusText(selectedRow?.status || 'SUCCESS') }}
                </v-chip>
              </div>
            </v-card-text>
          </v-card>

          <v-textarea
            v-model="restoreReason"
            label="復元理由（必須）"
            placeholder="例：誤データ更新のため、前日バックアップへ戻す"
            variant="outlined"
            density="comfortable"
            auto-grow
            rows="3"
            :error="restoreReasonTouched && !restoreReasonValid"
            :error-messages="
              restoreReasonTouched && !restoreReasonValid ? ['理由を入力してください'] : []
            "
          />

          <v-alert class="mt-3" type="warning" variant="tonal" density="comfortable">
            復元はデータを巻き戻す可能性があります。実行前に十分確認してください。
          </v-alert>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="tonal" @click="closeRestoreModal">キャンセル</v-btn>
          <v-btn
            color="black"
            :loading="isRestoring"
            :disabled="!restoreReasonValid"
            @click="doRestore"
          >
            実行
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { useBackupRecoveryController } from '../controller/backupRecovery.controller'
import { backupHistoryHeaders } from '@/modules/adminsystem/backuprecovery/consts/backupRecovery.constants'

const {
  // State
  loadingHistory,
  history,
  nextBackup,
  backupConfirmOpen,
  isBackingUp,
  restoreConfirmOpen,
  selectedRow,
  restoreReason,
  restoreReasonTouched,
  isRestoring,
  resultMessage,
  headers,

  // Computeds
  lastBackup,
  restoreReasonValid,

  // Methods
  goBack,
  openBackupConfirm,
  doBackup,
  openRestoreConfirm,
  closeRestoreModal,
  doRestore,
  rowOf,
  statusText,
  statusColor
} = useBackupRecoveryController()
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/backup-recovery.scss';
</style>
