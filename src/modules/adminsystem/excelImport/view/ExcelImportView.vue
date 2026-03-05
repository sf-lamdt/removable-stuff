<template>
  <div class="ui-060">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">Excel Import テンプレート管理</h1>
      </div>
    </div>

    <v-card elevation="2">
      <v-card-title class="text-subtitle-1 font-weight-bold"
        >【テンプレートファイル一覧】</v-card-title
      >
      <v-divider />
      <v-data-table
        :headers="tableHeaders"
        :items="templateList"
        density="comfortable"
        class="template-table"
      >
        <template #[`item.type`]="{ item }">
          <span class="font-weight-medium">{{ item.type }}</span>
        </template>

        <template #[`item.currentFile`]="{ item }">
          <span class="text-mono">{{ item.currentFile }}</span>
        </template>

        <template #[`item.updatedDate`]="{ item }">
          {{ item.updatedDate }}
        </template>

        <template #[`item.actions`]="{ item }">
          <div class="d-flex ga-2">
            <v-btn
              size="small"
              variant="outlined"
              prepend-icon="mdi-upload"
              @click="openUploadDialog(item.key)"
            >
              アップロード
            </v-btn>
            <v-btn
              size="small"
              variant="outlined"
              prepend-icon="mdi-download"
              @click="downloadTemplateFile(item.key)"
            >
              ダウンロード
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <v-alert type="info" variant="tonal" density="comfortable" class="mt-4">
      ※ 客先指定RAはユーザーが直接アップロード（テンプレート不要）
    </v-alert>

    <!-- Upload Dialog -->
    <v-dialog v-model="uploadDialogOpen" max-width="500">
      <v-card>
        <v-card-title>テンプレートファイルをアップロード</v-card-title>
        <v-divider />
        <v-card-text class="pt-4">
          <div class="text-body-2 mb-3"><b>Import Type:</b> {{ selectedTemplateType }}</div>
          <v-file-input
            v-model="uploadFile"
            label="Excelファイルを選択"
            accept=".xlsx,.xls"
            variant="outlined"
            density="comfortable"
            prepend-icon="mdi-file-excel"
          />
        </v-card-text>
        <v-divider />
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="uploadDialogOpen = false">キャンセル</v-btn>
          <v-btn color="primary" @click="uploadTemplateFile">アップロード</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// State
const uploadDialogOpen = ref(false)
const selectedTemplateType = ref('')
const uploadFile = ref<File[]>([])

// Template data
const templateList = ref([
  {
    key: 'PRECONDITION',
    type: 'RA前提条件表',
    currentFile: 'precondition_v2.xlsx',
    updatedDate: '2025/12/01'
  },
  {
    key: 'RA_MASTER',
    type: 'RAマスタ',
    currentFile: 'ra_master_v1.xlsx',
    updatedDate: '2025/11/20'
  }
])

// Table headers
const tableHeaders = computed(() => [
  { title: 'タイプ', key: 'type', width: '25%' },
  { title: '現在のファイル', key: 'currentFile', width: '35%' },
  { title: '更新日', key: 'updatedDate', width: '20%' },
  { title: '操作', key: 'actions', width: '20%', sortable: false }
])

// Methods
const openUploadDialog = (templateKey: string) => {
  const template = templateList.value.find((t) => t.key === templateKey)
  if (template) {
    selectedTemplateType.value = template.type
    uploadFile.value = []
    uploadDialogOpen.value = true
  }
}

const uploadTemplateFile = async () => {
  if (uploadFile.value.length === 0) {
    alert('ファイルを選択してください')
    return
  }
  // TODO: Implement file upload logic
  console.log('Uploading:', uploadFile.value[0])
  uploadDialogOpen.value = false
}

const downloadTemplateFile = (templateKey: string) => {
  // TODO: Implement template download logic
  console.log('Downloading template for:', templateKey)
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.ui-060 {
  .template-table {
    :deep(.v-table__wrapper) {
      border-radius: 4px;
    }
  }
}
</style>
