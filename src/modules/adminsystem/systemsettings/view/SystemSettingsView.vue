<template>
  <div class="ui-062">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">システム設定</h1>
        <div class="text-body-2 text-grey-darken-1">設定変更は即時反映されます（保存後）</div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="tonal" @click="resetToStored">リセット</v-btn>
        <v-btn
          color="black"
          prepend-icon="mdi-content-save"
          size="large"
          :disabled="!isDirty"
          @click="openConfirm"
        >
          保存
        </v-btn>
      </div>
    </div>

    <v-alert v-if="saveMessage" class="mb-4" type="success" variant="tonal" density="comfortable">
      {{ saveMessage }}
    </v-alert>

    <v-form ref="formRef">
      <v-tabs v-model="activeTab" bg-color="transparent" class="mb-4">
        <v-tab value="session">セッション設定</v-tab>
        <v-tab value="file">ファイル設定</v-tab>
        <v-tab value="email">メール設定</v-tab>
        <v-tab value="master">マスターデータ設定</v-tab>
        <v-tab value="maintenance">メンテナンス設定</v-tab>
        <v-tab value="labor">労働保険設定</v-tab>
      </v-tabs>

      <v-window v-model="activeTab">
        <!-- Tab 1: Session Settings (MOSTLY READ-ONLY) -->
        <v-window-item value="session">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">セッション設定</v-card-title>
            <v-card-text>
              <v-text-field
                :model-value="draft.inactivityTimeoutMinutes"
                label="非アクティブタイムアウト"
                variant="outlined"
                density="comfortable"
                readonly
                suffix="分"
                hint="環境変数でのみ設定可能（読み取り専用）"
                persistent-hint
              />

              <v-text-field
                :model-value="draft.tokenRefreshIntervalMinutes"
                label="トークンリフレッシュ間隔"
                variant="outlined"
                density="comfortable"
                readonly
                suffix="分"
                hint="読み取り専用"
                persistent-hint
              />

              <v-text-field
                :model-value="draft.concurrentSessionsAllowed"
                label="同時セッション許可数"
                variant="outlined"
                density="comfortable"
                readonly
                suffix="デバイス"
                hint="最大3デバイス（読み取り専用）"
                persistent-hint
              />

              <v-switch
                :model-value="draft.autoLogoutOnBrowserClose"
                label="ブラウザ閉鎖時自動ログアウト"
                color="black"
                inset
                disabled
                hint="読み取り専用"
                persistent-hint
              />

              <v-alert type="info" variant="tonal" density="compact" class="mt-4">
                これらの設定は環境変数でのみ変更可能です。UIからは変更できません。
              </v-alert>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Tab 2: File Settings (CONFIGURABLE) -->
        <v-window-item value="file">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">ファイル設定</v-card-title>
            <v-card-text>
              <v-text-field
                v-model.number="draft.maxUploadSizeMB"
                label="最大アップロードサイズ"
                type="number"
                min="1"
                max="50"
                variant="outlined"
                density="comfortable"
                suffix="MB"
                :rules="rules.maxUploadSize"
                hint="1-50MBの範囲で設定可能"
                persistent-hint
              />

              <v-combobox
                v-model="draft.allowedFileTypes"
                :items="EXTENSION_OPTIONS"
                label="許可ファイルタイプ"
                multiple
                chips
                clearable
                variant="outlined"
                density="comfortable"
                :rules="rules.fileTypes"
                hint="複数選択可能"
                persistent-hint
              />

              <v-text-field
                v-model.number="draft.autoCompressionThresholdMB"
                label="自動圧縮しきい値"
                type="number"
                min="5"
                max="20"
                variant="outlined"
                density="comfortable"
                suffix="MB"
                :rules="rules.autoCompressionThreshold"
                hint="5-20MBの範囲で設定可能"
                persistent-hint
              />

              <v-switch
                v-model="draft.virusScanEnabled"
                label="ウイルススキャン"
                color="black"
                inset
                hint="有効/無効を切り替え"
                persistent-hint
              />
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Tab 3: Email Settings (MIXED) -->
        <v-window-item value="email">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">メール設定</v-card-title>
            <v-card-text>
              <!-- Approval Notification Strategy (VIEW-ONLY) -->
              <v-card variant="outlined" class="mb-4">
                <v-card-title class="text-body-1 font-weight-bold">
                  承認通知設定（システム固定 - 変更不可）
                </v-card-title>
                <v-card-text>
                  <v-list density="compact">
                    <v-list-item>
                      <v-list-item-title>承認者 (main approver)</v-list-item-title>
                      <template #append>
                        <v-chip size="small" color="success">✓ メール送信</v-chip>
                      </template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>代理承認者 (deputy 1)</v-list-item-title>
                      <template #append>
                        <v-chip size="small" color="grey">✗ ダッシュボードのみ</v-chip>
                      </template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>代理承認者 (deputy 2)</v-list-item-title>
                      <template #append>
                        <v-chip size="small" color="grey">✗ ダッシュボードのみ</v-chip>
                      </template>
                    </v-list-item>
                  </v-list>
                  <v-alert type="info" variant="tonal" density="compact" class="mt-2">
                    この設定はデータベースレベルで固定されており、UIからは変更できません。メール削減のためのシステム設計です。
                  </v-alert>
                </v-card-text>
              </v-card>

              <!-- SMTP Settings (CONFIGURABLE) -->
              <v-text-field
                v-model="draft.smtpServer"
                label="SMTPサーバー"
                variant="outlined"
                density="comfortable"
                :rules="[(v) => !!v || '必須です']"
              />

              <v-text-field
                v-model.number="draft.smtpPort"
                label="SMTPポート"
                type="number"
                variant="outlined"
                density="comfortable"
                :rules="rules.smtpPort"
              />

              <v-text-field
                v-model="draft.smtpUsername"
                label="SMTPユーザー名"
                variant="outlined"
                density="comfortable"
                type="password"
              />

              <v-text-field
                v-model="draft.smtpPassword"
                label="SMTPパスワード"
                variant="outlined"
                density="comfortable"
                type="password"
              />

              <v-text-field
                v-model="draft.fromAddress"
                label="送信元アドレス"
                variant="outlined"
                density="comfortable"
                :rules="rules.email"
              />

              <v-textarea
                v-model="draft.safetyOfficerMailList"
                label="安全管理者メールリスト"
                variant="outlined"
                density="comfortable"
                rows="2"
                hint="カンマ区切りまたは改行区切り"
                persistent-hint
              />

              <v-textarea
                v-model="draft.generalAffairsMailList"
                label="総務メールリスト"
                variant="outlined"
                density="comfortable"
                rows="2"
                hint="カンマ区切りまたは改行区切り"
                persistent-hint
              />

              <!-- Email Templates -->
              <div class="mt-4">
                <div class="text-subtitle-2 font-weight-bold mb-2">メールテンプレート（10件）</div>
                <v-list density="compact" variant="outlined">
                  <v-list-item
                    v-for="(template, index) in emailTemplates"
                    :key="index"
                    :title="template.name"
                  >
                    <template #append>
                      <v-btn size="small" variant="text" @click="editEmailTemplate(template)">
                        編集
                      </v-btn>
                    </template>
                  </v-list-item>
                </v-list>
              </div>

              <div class="d-flex ga-2 mt-4">
                <v-btn variant="outlined" prepend-icon="mdi-lan-connect" @click="mockTestSmtp">
                  SMTP接続テスト
                </v-btn>
                <v-btn variant="outlined" prepend-icon="mdi-email" @click="testEmail">
                  テストメール送信
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Tab 4: Master Data Settings (CONFIGURABLE) -->
        <v-window-item value="master">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">マスターデータ設定</v-card-title>
            <v-card-text>
              <v-select
                v-model="draft.syncSchedule"
                :items="TIME_OPTIONS"
                label="同期スケジュール"
                variant="outlined"
                density="comfortable"
              />

              <v-text-field
                v-model="draft.syncSourceUrl"
                label="同期ソースURL"
                variant="outlined"
                density="comfortable"
                :rules="[(v) => !!v || '必須です']"
              />

              <v-switch
                v-model="draft.autoSyncEnabled"
                label="自動同期を有効化"
                color="black"
                inset
              />

              <v-text-field
                :model-value="draft.lastSyncStatus || '—'"
                label="最終同期ステータス"
                variant="outlined"
                density="comfortable"
                readonly
                hint="表示のみ"
                persistent-hint
              />

              <div class="d-flex align-center justify-space-between mt-4">
                <div class="text-body-2">
                  最終同期日時：
                  <span class="text-grey-darken-1">
                    {{
                      draft.lastSyncAt ? new Date(draft.lastSyncAt).toLocaleString('ja-JP') : '—'
                    }}
                  </span>
                </div>
                <v-btn
                  variant="outlined"
                  prepend-icon="mdi-sync"
                  :disabled="!draft.autoSyncEnabled"
                  @click="mockSyncNow"
                >
                  今すぐ同期
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Tab 5: Maintenance Settings (MIXED) -->
        <v-window-item value="maintenance">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">メンテナンス設定</v-card-title>
            <v-card-text>
              <v-text-field
                v-model="draft.maintenanceWindow"
                label="メンテナンスウィンドウ"
                variant="outlined"
                density="comfortable"
                hint="例: 毎週日曜 2:00-4:00"
                persistent-hint
              />

              <v-text-field
                v-model.number="draft.downtimeNotificationLeadTime"
                label="ダウンタイム通知リードタイム"
                type="number"
                variant="outlined"
                density="comfortable"
                suffix="時間"
                hint="メンテナンス前に通知する時間"
                persistent-hint
              />

              <v-text-field
                :model-value="draft.backupSchedule"
                label="バックアップスケジュール"
                variant="outlined"
                density="comfortable"
                readonly
                hint="表示のみ（FR35）"
                persistent-hint
              />

              <v-text-field
                :model-value="draft.backupRetention"
                label="バックアップ保持期間"
                variant="outlined"
                density="comfortable"
                readonly
                hint="インフラ設定（表示のみ）"
                persistent-hint
              />
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Tab 6: Labor Insurance Settings (CONFIGURABLE) -->
        <v-window-item value="labor">
          <v-card elevation="2">
            <v-card-title class="text-subtitle-1 font-weight-bold">労働保険設定</v-card-title>
            <v-card-text>
              <v-row>
                <v-col cols="12" sm="4">
                  <v-text-field
                    v-model.number="draft.laborInsuranceRates['361']"
                    label="労災保険率 - 機械361"
                    type="number"
                    step="0.001"
                    min="0"
                    max="100"
                    variant="outlined"
                    density="comfortable"
                    suffix="%"
                    :rules="rules.laborRate"
                  />
                </v-col>
                <v-col cols="12" sm="4">
                  <v-text-field
                    v-model.number="draft.laborInsuranceRates['362']"
                    label="労災保険率 - 機械その他362"
                    type="number"
                    step="0.001"
                    min="0"
                    max="100"
                    variant="outlined"
                    density="comfortable"
                    suffix="%"
                    :rules="rules.laborRate"
                  />
                </v-col>
                <v-col cols="12" sm="4">
                  <v-text-field
                    v-model.number="draft.laborInsuranceRates['370']"
                    label="労災保険率 - 建設370"
                    type="number"
                    step="0.001"
                    min="0"
                    max="100"
                    variant="outlined"
                    density="comfortable"
                    suffix="%"
                    :rules="rules.laborRate"
                  />
                </v-col>
              </v-row>

              <v-text-field
                v-model="draft.rateEffectiveDate"
                label="適用開始日"
                type="date"
                variant="outlined"
                density="comfortable"
                class="mt-4"
              />

              <div class="d-flex align-center mt-4">
                <v-btn variant="text" prepend-icon="mdi-history" @click="viewRateHistory">
                  履歴を表示
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>
      </v-window>

      <div class="d-flex justify-end mt-4">
        <v-btn
          color="black"
          size="large"
          prepend-icon="mdi-content-save"
          :disabled="!isDirty"
          @click="openConfirm"
        >
          保存
        </v-btn>
      </div>
    </v-form>

    <v-dialog v-model="confirmDialog" max-width="560">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">保存確認</v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-2 mb-3">この設定で保存しますか？（保存後すぐ反映）</div>
          <ul class="text-body-2">
            <li>最大アップロード：{{ draft.maxUploadSizeMB }}MB</li>
            <li>許可ファイルタイプ：{{ draft.allowedFileTypes?.join(', ') || '—' }}</li>
            <li>送信元：{{ draft.fromAddress }}</li>
            <li>自動同期：{{ draft.autoSyncEnabled ? 'ON' : 'OFF' }}</li>
            <li>
              労災保険率：361={{ draft.laborInsuranceRates['361'] }}%, 362={{
                draft.laborInsuranceRates['362']
              }}%, 370={{ draft.laborInsuranceRates['370'] }}%
            </li>
          </ul>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="tonal" @click="confirmDialog = false">キャンセル</v-btn>
          <v-btn color="black" @click="save">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useSystemSettingsController } from '../controller/systemSettings.controller'

const {
  // State
  draft,
  formRef,
  confirmDialog,
  saveMessage,

  // Options
  EXTENSION_OPTIONS,
  TIME_OPTIONS,

  // Computed
  isDirty,
  rules,

  // Methods
  openConfirm,
  save,
  resetToStored,
  mockTestSmtp,
  mockSyncNow,
  testEmail,
  viewRateHistory
} = useSystemSettingsController()

// Tab state
const activeTab = ref('session')

// Email templates (mock data) - 10 templates per FR33
const emailTemplates = [
  { id: 1, name: '申請通知' },
  { id: 2, name: '承認完了通知' },
  { id: 3, name: '却下通知' },
  { id: 4, name: '完了登録通知' },
  { id: 5, name: '削除申請通知' },
  { id: 6, name: '削除承認通知' },
  { id: 7, name: '完了登録リマインダー' },
  { id: 8, name: '承認リマインダー' },
  { id: 9, name: '工事担当者変更通知' },
  { id: 10, name: '工事責任者変更通知' }
]

const editEmailTemplate = (template: any) => {
  // In real app, navigate to email template edit page
  console.log('Edit email template:', template)
}
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/system-settings.scss';
</style>
