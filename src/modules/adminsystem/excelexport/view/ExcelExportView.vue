<template>
  <div class="ui-070">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">Excelエクスポート</h1>
        <div class="text-body-2 text-grey-darken-1">
          種別選択 → フィルター設定 → （看板はテンプレート選択）→ Excel出力
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="tonal" prepend-icon="mdi-arrow-left" @click="goBack">戻る</v-btn>
        <v-btn
          color="black"
          size="large"
          prepend-icon="mdi-download"
          :disabled="!canExport"
          @click="doExport"
        >
          Excel出力
        </v-btn>
      </div>
    </div>

    <v-row>
      <v-col cols="12" md="4">
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold"
            >① 出力種別（{{ exportTypeOptions.length }} types）</v-card-title
          >
          <v-card-text>
            <v-select
              v-model="exportType"
              :items="exportTypeOptions"
              item-title="title"
              item-value="value"
              label="出力種別"
              variant="outlined"
              density="comfortable"
              clearable
              @update:modelValue="onChangeType"
            />
            <div class="text-caption text-grey-darken-1 mt-2">
              ※ Typeを選ぶとフィルターが自動で切り替わります。
            </div>
          </v-card-text>
        </v-card>

        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold">② フィルター</v-card-title>
          <v-card-text>
            <v-alert
              v-if="!exportType"
              type="info"
              variant="tonal"
              density="comfortable"
              title="まずは種別を選択してください"
            >
              出力種別を選択すると、必要なフィルターが表示されます。
            </v-alert>

            <template v-else>
              <div v-for="field in activeFilters" :key="field.key" class="mb-3">
                <v-text-field
                  v-if="field.type === 'TEXT'"
                  v-model="filters[field.key]"
                  :label="labelWithRequired(field.label, field.required)"
                  :placeholder="field.placeholder"
                  variant="outlined"
                  density="comfortable"
                  clearable
                />

                <v-select
                  v-else-if="field.type === 'SELECT'"
                  v-model="filters[field.key]"
                  :label="labelWithRequired(field.label, field.required)"
                  :items="field.options || []"
                  item-title="title"
                  item-value="value"
                  variant="outlined"
                  density="comfortable"
                  clearable
                />

                <!-- DATE -->
                <v-text-field
                  v-else-if="field.type === 'DATE'"
                  v-model="filters[field.key]"
                  type="date"
                  :label="labelWithRequired(field.label, field.required)"
                  variant="outlined"
                  density="comfortable"
                  clearable
                />
              </div>

              <v-alert
                v-if="validationError"
                class="mt-2"
                type="error"
                variant="tonal"
                density="comfortable"
              >
                {{ validationError }}
              </v-alert>

              <div class="d-flex ga-2 mt-3">
                <v-btn variant="outlined" prepend-icon="mdi-refresh" @click="resetFilters"
                  >リセット</v-btn
                >
                <v-btn variant="outlined" prepend-icon="mdi-check" @click="validate"
                  >チェック</v-btn
                >
              </div>
            </template>
          </v-card-text>
        </v-card>

        <v-card v-if="exportType === 'SIGNBOARD'" elevation="2">
          <v-card-title class="text-subtitle-1 font-weight-bold"
            >③ 看板テンプレート（FR16）</v-card-title
          >
          <v-card-text>
            <v-select
              v-model="signboardTemplate"
              :items="signboardTemplateOptions"
              item-title="title"
              item-value="value"
              label="テンプレート"
              variant="outlined"
              density="comfortable"
              clearable
            />
            <div class="d-flex ga-2 mt-3">
              <v-btn
                variant="outlined"
                prepend-icon="mdi-file-download"
                @click="downloadTemplateMock"
              >
                テンプレートDL（仮）
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card elevation="2">
          <v-card-title
            class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
          >
            設定内容プレビュー
            <v-chip size="small" variant="tonal">Preview</v-chip>
          </v-card-title>
          <v-divider />
          <v-card-text>
            <v-alert
              v-if="!exportType"
              type="info"
              variant="tonal"
              density="comfortable"
              class="mb-3"
            >
              左側で出力種別とフィルターを設定してください。
            </v-alert>

            <div v-else>
              <div class="text-body-2 mb-2"><b>Type:</b> {{ exportType }}</div>
              <div v-if="exportType === 'SIGNBOARD'" class="text-body-2 mb-2">
                <b>Template:</b> {{ signboardTemplate ?? '未選択' }}
              </div>

              <v-card variant="outlined">
                <v-card-text>
                  <div class="text-subtitle-2 font-weight-bold mb-2">Filters</div>
                  <pre class="preview-pre">{{ prettyFilters }}</pre>
                </v-card-text>
              </v-card>

              <div class="d-flex justify-end ga-2 mt-4">
                <v-btn variant="outlined" prepend-icon="mdi-refresh" @click="resetAll"
                  >全部リセット</v-btn
                >
                <v-btn
                  color="black"
                  size="large"
                  prepend-icon="mdi-download"
                  :disabled="!canExport"
                  @click="doExport"
                >
                  Excel出力
                </v-btn>
              </div>

              <v-alert
                v-if="exportResult"
                class="mt-4"
                type="success"
                variant="tonal"
                density="comfortable"
                title="出力結果"
              >
                {{ exportResult }}
              </v-alert>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { useExcelExportController } from '../controller/excelExport.controller'

const {
  // State
  exportType,
  filters,
  signboardTemplate,
  validationError,
  exportResult,

  // Options
  exportTypeOptions,
  signboardTemplateOptions,

  // Computed
  activeFilters,
  prettyFilters,
  canExport,

  // Methods
  onChangeType,
  labelWithRequired,
  validate,
  resetFilters,
  resetAll,
  downloadTemplateMock,
  goBack,
  doExport
} = useExcelExportController()
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/excel-export.scss';
</style>
