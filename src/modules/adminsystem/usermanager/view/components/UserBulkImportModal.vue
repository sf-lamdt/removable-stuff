<template>
  <v-dialog v-model="open" max-width="920">
    <v-card>
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <span>CSV一括インポート</span>
        <v-btn icon="mdi-close" variant="text" @click="close" />
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-file-input
          v-model="file"
          label="CSVファイル"
          accept=".csv"
          variant="outlined"
          density="comfortable"
          show-size
          prepend-icon="mdi-file-delimited"
          clearable
          @update:modelValue="onSelectFile"
        />

        <div class="d-flex ga-2 mt-3">
          <v-btn
            variant="outlined"
            prepend-icon="mdi-magnify"
            :disabled="!file || isParsing"
            @click="parseCsv"
          >
            プレビュー
          </v-btn>

          <v-btn variant="tonal" prepend-icon="mdi-refresh" @click="reset"> リセット </v-btn>
        </div>

        <v-alert v-if="error" class="mt-3" type="error" variant="tonal" density="comfortable">
          {{ error }}
        </v-alert>

        <v-skeleton-loader v-if="isParsing" type="table" class="mt-4" />

        <template v-else>
          <v-alert
            v-if="preview.length === 0"
            class="mt-4"
            type="info"
            variant="tonal"
            density="comfortable"
            title="プレビューはまだありません"
          >
            CSVファイルを選択して「プレビュー」を押してください。
          </v-alert>

          <template v-else>
            <div class="d-flex flex-wrap ga-2 mt-4 mb-2">
              <v-chip size="small" variant="tonal">件数: {{ preview.length }}</v-chip>
              <v-chip size="small" variant="tonal" color="black"> エラー: {{ errorCount }} </v-chip>
            </div>

            <v-data-table
              :headers="headers"
              :items="preview"
              density="comfortable"
              class="elevation-0"
              :items-per-page="10"
            >
              <!-- ✅ IMPORTANT: slot name has dot => use dynamic argument -->
              <template v-slot:[`item.result`]="{ item }">
                <v-chip
                  size="small"
                  variant="tonal"
                  :color="rowOf(item).result === 'OK' ? 'success' : 'error'"
                >
                  {{ rowOf(item).result }}
                </v-chip>
              </template>
            </v-data-table>
          </template>
        </template>
      </v-card-text>

      <v-divider />

      <v-card-actions class="justify-end">
        <v-btn variant="tonal" @click="close">閉じる</v-btn>

        <v-btn
          color="black"
          prepend-icon="mdi-check"
          :disabled="preview.length === 0 || errorCount > 0"
          @click="doImport"
        >
          インポート
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CsvPreviewRow, UserRow } from '../../entities/userManager.entities'
import { deepClone } from '../../consts/userManager.constants'

type Props = {
  modelValue: boolean
}
const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'imported', users: UserRow[]): void
}>()

const open = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const file = ref<File | null>(null)
const error = ref<string | null>(null)
const isParsing = ref(false)
const preview = ref<CsvPreviewRow[]>([])

const headers = [
  { title: '行', key: 'rowNo' },
  { title: 'User ID', key: 'userId' },
  { title: '氏名', key: 'nameJa' },
  { title: 'メール', key: 'email' },
  { title: '結果', key: 'result' },
  { title: 'メッセージ', key: 'message' }
]

const rowOf = (it: any) => (it?.raw ?? it) as CsvPreviewRow

const errorCount = computed(() => preview.value.filter((x) => x.result === 'NG').length)

const close = () => (open.value = false)

const reset = () => {
  file.value = null
  error.value = null
  preview.value = []
}

const onSelectFile = () => {
  error.value = null
  preview.value = []
}

function splitCsvLine(line: string): string[] {
  // NOTE: bản đơn giản (không xử lý dấu phẩy trong dấu nháy)
  return line.split(',').map((x) => x.trim())
}

const parseCsv = async () => {
  error.value = null
  preview.value = []

  if (!file.value) {
    error.value = 'ファイルを選択してください。'
    return
  }

  const name = file.value.name.toLowerCase()
  if (!name.endsWith('.csv')) {
    error.value = 'CSV形式のみ対応です。'
    return
  }

  isParsing.value = true
  try {
    const text = await file.value.text()
    const lines = text.split(/\r?\n/).filter((x) => x.trim().length > 0)

    // skip header row
    const dataLines = lines.slice(1)

    const rows: CsvPreviewRow[] = dataLines.map((ln, idx) => {
      const cols = splitCsvLine(ln)

      const userId = cols[0] || ''
      const nameJa = cols[1] || ''
      const email = cols[2] || ''

      let result: 'OK' | 'NG' = 'OK'
      const messages: string[] = []

      if (!userId) messages.push('User ID必須')
      if (!nameJa) messages.push('氏名必須')
      if (!email) messages.push('メール必須')
      if (email && !/.+@.+\..+/.test(email)) messages.push('メール形式NG')

      if (messages.length > 0) result = 'NG'

      return {
        rowNo: idx + 2, // because header is row 1
        userId,
        nameJa,
        email,
        result,
        message: messages.join(' / ')
      }
    })

    preview.value = rows
  } catch {
    error.value = 'CSVの解析に失敗しました。'
  } finally {
    isParsing.value = false
  }
}

const doImport = () => {
  const okRows = preview.value.filter((x) => x.result === 'OK')

  const users: UserRow[] = okRows.map((x) => ({
    userId: x.userId,
    nameJa: x.nameJa,
    nameKana: '',
    email: x.email,
    department: 'OTHER',
    roles: ['INPUT_USER'],
    status: 'ACTIVE',
    lastLoginAt: null,
    phone: '',
    notes: ''
  }))

  emit('imported', deepClone(users))
  close()
}
</script>

<style scoped>
/* optional */
</style>
