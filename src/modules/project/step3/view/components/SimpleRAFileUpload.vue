<script setup lang="ts">
/**
 * P-03-03: Simple RA File Upload Component (formerly PAT-015)
 * File upload area for CUSTOMER_FILE mode
 */
import { ref, computed } from 'vue'

export interface Props {
  uploadedFile: File | null
  maxSizeMB?: number
}

interface Emits {
  (e: 'file-selected', file: File): void
  (e: 'file-removed'): void
}

const props = withDefaults(defineProps<Props>(), {
  maxSizeMB: 15
})

const emit = defineEmits<Emits>()

const isDragging = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)

// Accepted file formats
const ACCEPTED_FORMATS = ['.xlsx', '.xls', '.docx', '.doc', '.pptx', '.ppt', '.pdf']

const ACCEPTED_MIME_TYPES = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'application/vnd.ms-excel', // .xls
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'application/msword', // .doc
  'application/vnd.openxmlformats-officedocument.presentationml.presentation', // .pptx
  'application/vnd.ms-powerpoint', // .ppt
  'application/pdf' // .pdf
]

const maxSizeBytes = computed(() => props.maxSizeMB * 1024 * 1024)

const acceptedFormatsText = computed(() => {
  return 'Excel, Word, PowerPoint, PDF'
})

const validateFile = (file: File): string | null => {
  // Check file size
  if (file.size > maxSizeBytes.value) {
    return `ファイルサイズは${props.maxSizeMB}MB以下にしてください`
  }

  // Check file extension
  const extension = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!ACCEPTED_FORMATS.includes(extension)) {
    return `対応形式ではありません: ${acceptedFormatsText.value}`
  }

  return null
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    processFile(file)
  }
}

const handleDrop = (event: DragEvent) => {
  isDragging.value = false
  event.preventDefault()
  event.stopPropagation()

  const file = event.dataTransfer?.files?.[0]
  if (file) {
    processFile(file)
  }
}

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  event.stopPropagation()
  isDragging.value = true
}

const handleDragLeave = (event: DragEvent) => {
  event.preventDefault()
  event.stopPropagation()
  isDragging.value = false
}

const processFile = (file: File) => {
  const error = validateFile(file)
  if (error) {
    alert(error)
    return
  }

  emit('file-selected', file)
}

const handleRemoveFile = () => {
  emit('file-removed')
  // Reset file input
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

const handleClickUploadArea = () => {
  fileInputRef.value?.click()
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}
</script>

<template>
  <v-card elevation="2" class="pa-4">
    <h3 class="text-h6 font-weight-bold mb-4">
      <v-icon start color="grey">mdi-file-upload-outline</v-icon>
      客先指定RA帳票アップロード
    </h3>

    <v-alert type="info" variant="tonal" density="compact" class="mb-4">
      客先指定のRA帳票ファイルをアップロードしてください。アップロード後、Step 4-5
      をスキップして申請確認に進みます。
    </v-alert>

    <!-- Upload Area -->
    <div
      v-if="!uploadedFile"
      class="upload-area"
      :class="{ dragging: isDragging }"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @click="handleClickUploadArea"
    >
      <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-cloud-upload-outline</v-icon>

      <p class="text-h6 mb-2">ドラッグ＆ドロップ または</p>
      <v-btn color="black" variant="outlined" size="large" class="mb-4">
        <v-icon start>mdi-file-document-outline</v-icon>
        ファイル選択
      </v-btn>

      <div class="text-body-2 text-grey-darken-1">
        <p>対応形式: {{ acceptedFormatsText }}</p>
        <p>最大サイズ: {{ maxSizeMB }}MB</p>
      </div>

      <input
        ref="fileInputRef"
        type="file"
        :accept="ACCEPTED_FORMATS.join(',')"
        @change="handleFileSelect"
        style="display: none"
      />
    </div>

    <!-- Uploaded File Display -->
    <div v-else class="uploaded-file-section">
      <v-alert type="success" variant="tonal" density="compact" class="mb-3">
        <v-icon start>mdi-check-circle</v-icon>
        アップロード済ファイル
      </v-alert>

      <v-card variant="outlined" class="pa-3">
        <div class="d-flex align-center justify-space-between">
          <div class="d-flex align-center flex-1">
            <v-icon size="large" color="black" class="mr-3">
              {{ getFileIcon(uploadedFile.name) }}
            </v-icon>
            <div>
              <p class="text-body-1 font-weight-medium mb-0">{{ uploadedFile.name }}</p>
              <p class="text-body-2 text-grey-darken-1">{{ formatFileSize(uploadedFile.size) }}</p>
            </div>
          </div>

          <v-btn color="error" variant="text" size="small" @click.stop="handleRemoveFile">
            <v-icon start>mdi-delete-outline</v-icon>
            削除
          </v-btn>
        </div>
      </v-card>
    </div>

    <!-- Validation Warning -->
    <v-alert v-if="!uploadedFile" type="warning" variant="tonal" density="compact" class="mt-4">
      <v-icon start>mdi-alert</v-icon>
      ファイルをアップロードしてから申請に進んでください
    </v-alert>
  </v-card>
</template>

<script lang="ts">
export default {
  methods: {
    getFileIcon(filename: string): string {
      const extension = filename.split('.').pop()?.toLowerCase()

      switch (extension) {
        case 'xlsx':
        case 'xls':
          return 'mdi-file-excel'
        case 'docx':
        case 'doc':
          return 'mdi-file-word'
        case 'pptx':
        case 'ppt':
          return 'mdi-file-powerpoint'
        case 'pdf':
          return 'mdi-file-pdf-box'
        default:
          return 'mdi-file-document'
      }
    }
  }
}
</script>

<style scoped lang="scss">
@use '@/assets/project/simple-ra-file-upload.scss';
</style>
