<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRaMasterAddController } from '../../../controller/add/raMasterAdd.controller'

const controller = useRaMasterAddController()
const {
  type,
  codeMode,
  codeManual,
  name,
  category,
  description,
  relatedHazards,
  showSaveConfirm,
  showCancelConfirm,
  snackbar,
  snackText,
  typeOptions,
  categoryOptions,
  hazardOptions,
  isMitigation,
  autoCodePreview
} = storeToRefs(controller)

const { init, openSaveConfirm, executeSave, onCancel, goBack } = controller

// Form validation UI
const formRef = ref<any>(null)
const formValid = ref(false)

const rules = {
  required: (v: any) => (String(v ?? '').trim() ? true : '必須項目です。'),
  atLeastOne: (v: any) => {
    if (!isMitigation.value) return true
    return Array.isArray(v) && v.length > 0 ? true : '1つ以上選択してください。'
  }
}

const onSaveClick = async () => {
  const { valid } = (await formRef.value?.validate()) || {}
  if (!valid) {
    controller.snackbar = true
    controller.snackText = '入力内容を確認してください。'
    return
  }
  openSaveConfirm()
}

watch(type, () => {
  if (!isMitigation.value) relatedHazards.value = []
  if (codeMode.value === 'AUTO') codeManual.value = ''
})

onMounted(() => {
  init()
})
</script>

<template>
  <div class="ui-090 pa-6">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">RAマスタ追加（UI-090）</h1>
        <div class="text-body-2 text-grey-darken-1">
          データ種別 → 入力 → 確認 → 保存（UI-043へ戻る）
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="outlined" prepend-icon="mdi-arrow-left" @click="onCancel">
          キャンセル
        </v-btn>
        <v-btn color="black" prepend-icon="mdi-content-save" @click="onSaveClick"> 保存 </v-btn>
      </div>
    </div>

    <v-card elevation="2">
      <v-card-title class="text-subtitle-1 font-weight-bold">① 基本情報</v-card-title>
      <v-divider />
      <v-card-text>
        <v-form ref="formRef" v-model="formValid">
          <v-row>
            <v-col cols="12" md="4">
              <v-select
                v-model="type"
                :items="typeOptions"
                item-title="title"
                item-value="value"
                label="データ種別（Type）"
                variant="outlined"
                density="comfortable"
                :rules="[rules.required]"
              />
            </v-col>

            <v-col cols="12" md="4">
              <div class="d-flex align-center justify-space-between mb-2">
                <div class="text-body-2 font-weight-medium">コード（Code）</div>
                <v-switch
                  v-model="codeMode"
                  true-value="AUTO"
                  false-value="MANUAL"
                  density="compact"
                  hide-details
                  inset
                  label="Auto"
                />
              </div>

              <v-text-field
                v-model="codeManual"
                :disabled="codeMode === 'AUTO'"
                :placeholder="codeMode === 'AUTO' ? autoCodePreview : '例）HZ-001'"
                label="コード"
                variant="outlined"
                density="comfortable"
                :rules="codeMode === 'AUTO' ? [] : [rules.required]"
              />
              <div v-if="codeMode === 'AUTO'" class="text-caption text-grey-darken-1">
                ※ 保存時に自動採番します（例：{{ autoCodePreview }}）
              </div>
            </v-col>

            <v-col cols="12" md="4">
              <v-select
                v-model="category"
                :items="categoryOptions"
                label="カテゴリ（Category）"
                variant="outlined"
                density="comfortable"
                clearable
                :rules="[rules.required]"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="name"
                label="名称（Name）"
                variant="outlined"
                density="comfortable"
                :rules="[rules.required]"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-autocomplete
                v-if="isMitigation"
                v-model="relatedHazards"
                :items="hazardOptions"
                item-title="title"
                item-value="value"
                label="関連危険源（複数選択）"
                variant="outlined"
                density="comfortable"
                multiple
                chips
                closable-chips
                clearable
                :rules="[rules.atLeastOne]"
              />
              <v-alert
                v-else
                type="info"
                variant="tonal"
                density="comfortable"
                class="mt-2"
                title="関連危険源"
              >
                ※ 「低減対策」を選択した場合のみ、関連危険源を選べます。
              </v-alert>
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="description"
                label="説明（Description）"
                variant="outlined"
                density="comfortable"
                rows="4"
                auto-grow
                :rules="[rules.required]"
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
    </v-card>

    <v-dialog v-model="showSaveConfirm" max-width="520">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">保存確認</v-card-title>
        <v-divider />
        <v-card-text>入力内容を保存しますか？</v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="showSaveConfirm = false">キャンセル</v-btn>
          <v-btn color="black" @click="executeSave">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="showCancelConfirm" max-width="520">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">キャンセル確認</v-card-title>
        <v-divider />
        <v-card-text>入力内容は保存されません。画面を閉じますか？</v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="showCancelConfirm = false"
            >戻る</v-btn
          >
          <v-btn color="black" @click="goBack">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>
  </div>
</template>

<style scoped>
.ui-090 {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
