<script setup lang="ts">
/**
 * UI-046: Template Upload/Edit
 * Main view component
 */
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTemplateUploadController } from '../controller/controller'
import { ACCEPTED_FILE_FORMATS } from '../consts/upload.constants'

const uploadController = useTemplateUploadController()

const { formData, isEditing, isSaving, errors } = storeToRefs(uploadController)
const { initialize, handleFileChange, handleSave, handleCancel } = uploadController

const fileInput = ref<File | null>(null)

const onFileSelected = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0] || null
  fileInput.value = file
  handleFileChange(file)
}

onMounted(() => {
  initialize()
})
</script>

<template>
  <div class="template-upload-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">
        {{ isEditing ? 'テンプレート編集' : '新規テンプレート作成' }}
      </h1>
    </div>

    <!-- Section 1: Form Fields -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-form-textbox</v-icon>
        テンプレート情報
      </v-card-title>
      <v-card-text class="pa-6">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="formData.name"
              label="テンプレート名"
              variant="outlined"
              density="comfortable"
              :error-messages="errors.name"
              required
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              v-model="formData.client"
              label="客先"
              variant="outlined"
              density="comfortable"
              :error-messages="errors.client"
              required
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-textarea
              v-model="formData.description"
              label="説明"
              variant="outlined"
              density="comfortable"
              rows="4"
            ></v-textarea>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Section 2: File Upload Area -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-info text-white">
        <v-icon start>mdi-file-upload</v-icon>
        ファイルアップロード
      </v-card-title>
      <v-card-text class="pa-6">
        <v-file-input
          v-model="fileInput"
          label="テンプレートファイル"
          variant="outlined"
          density="comfortable"
          :accept="ACCEPTED_FILE_FORMATS.join(',')"
          :error-messages="errors.file"
          prepend-icon="mdi-paperclip"
          @change="onFileSelected"
          :hint="isEditing ? 'ファイルを変更する場合のみ選択してください' : ''"
          persistent-hint
        >
          <template v-slot:selection="{ fileNames }">
            <v-chip color="black" size="small">
              {{ fileNames[0] }}
            </v-chip>
          </template>
        </v-file-input>

        <v-alert type="info" variant="tonal" class="mt-4">
          <div class="text-body-2">
            <strong>対応ファイル形式:</strong><br />
            Excel (.xlsx, .xls), Word (.docx), PDF (.pdf)<br />
            最大ファイルサイズ: 10MB
          </div>
        </v-alert>

        <div v-if="formData.file" class="mt-4">
          <v-card variant="outlined">
            <v-card-text>
              <div class="d-flex align-center">
                <v-icon color="black" class="mr-2">mdi-file-document</v-icon>
                <div>
                  <div class="font-weight-bold">{{ formData.file.name }}</div>
                  <div class="text-caption text-grey">
                    {{ (formData.file.size / 1024).toFixed(2) }} KB
                  </div>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </div>
      </v-card-text>
    </v-card>

    <!-- Error Alert -->
    <v-alert v-if="errors.general" type="error" variant="tonal" class="mb-4">
      {{ errors.general }}
    </v-alert>

    <!-- Section 3: Save/Cancel Buttons -->
    <v-card elevation="2">
      <v-card-text class="pa-6">
        <div class="d-flex gap-2 justify-end">
          <v-btn
            color="default"
            variant="outlined"
            @click="handleCancel"
            :disabled="isSaving"
            class="text-none"
          >
            キャンセル
          </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            @click="handleSave"
            :loading="isSaving"
            class="text-none"
          >
            <v-icon start>mdi-content-save</v-icon>
            保存
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/admin/template-upload.scss';
</style>
