<script setup lang="ts">
/**
 * DL-08-02: Delete Request Dialog (formerly UI-DLG-006)
 * Request deletion for APPROVED projects
 * Patterns: P-08-02 (Modal Dialog), P-08-01 (Form Entry)
 */
import { ref, computed } from 'vue'
import type { ProjectDetail } from '../../entities/entities'
import { getStatusLabel } from '../../consts/detail.constants'

interface Props {
  modelValue: boolean
  project: ProjectDetail | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', payload: { project: ProjectDetail; reason: string }): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const deleteReason = ref('')
const isSubmitting = ref(false)

const MIN_REASON_LENGTH = 1

const localDialog = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const isValid = computed(() => {
  return deleteReason.value.length >= MIN_REASON_LENGTH
})

const reasonError = computed(() => {
  if (deleteReason.value.length === 0) return ''
  if (deleteReason.value.length < MIN_REASON_LENGTH) {
    return `${MIN_REASON_LENGTH}文字以上入力してください (現在: ${deleteReason.value.length}文字)`
  }
  return ''
})

const handleSubmit = async () => {
  if (!isValid.value || !props.project) return

  isSubmitting.value = true

  try {
    // Emit submit event with project and reason
    emit('submit', {
      project: props.project,
      reason: deleteReason.value
    })

    // (Parent component will show success modal and close this dialog)
  } catch (error) {
    console.error('Failed to submit delete request:', error)
    alert('削除申請の送信に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}

const handleClose = () => {
  deleteReason.value = ''
  localDialog.value = false
}
</script>

<template>
  <v-dialog v-model="localDialog" max-width="600px" persistent>
    <v-card>
      <!-- Dialog Title (PAT-010) -->
      <v-card-title class="bg-error text-white d-flex align-center justify-space-between pa-4">
        <div class="d-flex align-center text-h6">
          <v-icon start>mdi-delete-alert</v-icon>
          工事削除申請
        </div>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          color="white"
          @click="handleClose"
        ></v-btn>
      </v-card-title>

      <v-card-text class="pa-6">
        <!-- Project Summary Display (for user confirmation) -->
        <v-card v-if="project" variant="outlined" class="mb-4 pa-4 bg-grey-lighten-5">
          <div class="text-body-2 mb-2"><strong>工事コード:</strong> {{ project.projectCode }}</div>
          <div class="text-body-2 mb-2"><strong>工事名称:</strong> {{ project.projectName }}</div>
          <div class="text-body-2">
            <strong>ステータス:</strong> {{ getStatusLabel(project.status) }}
          </div>
        </v-card>

        <!-- Message about 2-stage approval -->
        <v-alert type="info" variant="tonal" density="compact" class="mb-4">
          <v-icon start>mdi-information</v-icon>
          この工事を削除するには2段階の承認が必要です
        </v-alert>

        <!-- Approval Stages Display -->
        <v-card variant="outlined" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold pa-3 bg-grey-lighten-4">
            承認段階
          </v-card-title>
          <v-card-text class="pa-4">
            <!-- Stage 1 -->
            <div class="mb-3">
              <div class="d-flex align-center mb-2">
                <v-chip size="small" color="primary" class="mr-2">Stage 1</v-chip>
                <span class="text-body-1 font-weight-medium">承認者</span>
              </div>
              <div class="ml-8 text-body-2 text-grey-darken-1">
                承認者 / 代理承認者 / 代理承認者 - いずれか1名
              </div>
            </div>

            <v-divider class="my-3"></v-divider>

            <!-- Stage 2 -->
            <div>
              <div class="d-flex align-center mb-2">
                <v-chip size="small" color="warning" class="mr-2">Stage 2</v-chip>
                <span class="text-body-1 font-weight-medium">工事安全</span>
              </div>
              <div class="ml-8 text-body-2 text-grey-darken-1">Safety Officer</div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Delete Reason Input (PAT-009: Form Entry) -->
        <div class="mb-2">
          <label class="text-body-2 font-weight-medium">
            削除理由 <span class="text-error">*</span>
          </label>
          <v-textarea
            v-model="deleteReason"
            placeholder="削除が必要な理由を詳しく入力してください（20文字以上）"
            variant="outlined"
            density="compact"
            rows="4"
            :counter="500"
            :maxlength="500"
            :error-messages="reasonError"
            :error="!!reasonError"
            class="mt-2"
          ></v-textarea>
          <p v-if="!reasonError && deleteReason.length === 0" class="text-caption text-grey mt-1">
            20文字以上入力してください
          </p>
        </div>
      </v-card-text>

      <!-- Actions (PAT-010) -->
      <v-divider></v-divider>
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <!-- Cancel Button -->
        <v-btn
          color="default"
          variant="outlined"
          size="large"
          @click="handleClose"
          :disabled="isSubmitting"
          class="text-none"
        >
          キャンセル
        </v-btn>
        <!-- Submit Button -->
        <v-btn
          color="error"
          variant="elevated"
          size="large"
          :disabled="!isValid || isSubmitting"
          :loading="isSubmitting"
          @click="handleSubmit"
          class="text-none"
        >
          <v-icon start>mdi-send</v-icon>
          申請
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
