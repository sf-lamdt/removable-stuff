<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRaMasterEditController } from '../../../controller/edit/raMasterEdit.controller'

const controller = useRaMasterEditController()

const {
  isSafetyMeasures,
  code,
  name,
  category,
  description,
  relatedHazards,
  isLoading,
  snackbar,
  snackText,
  categoryOptions,
  hazardOptions,
  canSave,
  pageTitle
} = storeToRefs(controller)

const { load, save, goBack } = controller

onMounted(() => {
  void load()
})
</script>

<template>
  <div class="ui-091 pa-6">
    <div class="d-flex align-center justify-space-between mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">RAマスタ編集（UI-091）</h1>
        <div class="text-body-2 text-grey-darken-1">{{ pageTitle }} / コードは編集不可</div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="outlined" prepend-icon="mdi-close" @click="goBack">キャンセル</v-btn>
        <v-btn color="black" prepend-icon="mdi-content-save" :disabled="!canSave" @click="save">
          保存
        </v-btn>
      </div>
    </div>

    <v-card elevation="2">
      <v-card-title class="text-subtitle-1 font-weight-bold">入力</v-card-title>
      <v-divider />
      <v-card-text>
        <div v-if="isLoading" class="pa-6 text-center">
          <v-progress-circular indeterminate color="black" />
          <div class="mt-3">読み込み中...</div>
        </div>

        <v-row v-else>
          <v-col cols="12" md="6">
            <v-select
              :model-value="isSafetyMeasures ? '低減対策' : '危険源'"
              :items="['危険源', '低減対策']"
              label="データ種別"
              variant="outlined"
              density="comfortable"
              disabled
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="code"
              label="コード（編集不可）"
              variant="outlined"
              density="comfortable"
              readonly
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="name"
              label="名称（必須）"
              variant="outlined"
              density="comfortable"
              required
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select
              v-model="category"
              :items="categoryOptions"
              item-title="title"
              item-value="value"
              label="カテゴリ（必須）"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model="description"
              label="説明"
              variant="outlined"
              density="comfortable"
              rows="4"
            />
          </v-col>

          <v-col cols="12" v-if="isSafetyMeasures">
            <v-select
              v-model="relatedHazards"
              :items="hazardOptions"
              item-title="title"
              item-value="value"
              label="関連危険源（複数選択）"
              variant="outlined"
              density="comfortable"
              multiple
              clearable
              chips
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>
  </div>
</template>

<style scoped>
.ui-091 {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
