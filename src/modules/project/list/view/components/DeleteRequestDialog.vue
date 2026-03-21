<script setup lang="ts">
/**
 * DL-08-02: Delete Request (formerly UI-DLG-006)
 * Request deletion for APPROVED projects
 */
import { ref, computed } from 'vue'
import type { ProjectItem } from '../../entities/entities'

interface Props {
  modelValue: boolean
  project: ProjectItem | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', payload: { project: ProjectItem; reason: string }): void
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

    // Show success message
    alert('削除申請を送信しました。工事安全推進課の承認をお待ちください。')

    // Close dialog
    handleClose()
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
      <v-card-title class="bg-error text-white">
        <v-icon start>mdi-delete-alert</v-icon>
        承認済み工事の削除申請
      </v-card-title>

      <v-card-text class="pa-6">
        <!-- Alert Message -->
        <v-alert type="warning" variant="tonal" density="compact" class="mb-4">
          <v-icon start>mdi-alert</v-icon>
          承認済みの工事を削除するには承認が必要です
        </v-alert>

        <!-- Project Info -->
        <v-card v-if="project" variant="outlined" class="mb-4 pa-3">
          <div class="text-body-2 mb-1"><strong>工事コード:</strong> {{ project.code }}</div>
          <div class="text-body-2 mb-1"><strong>工事名称:</strong> {{ project.name }}</div>
          <div class="text-body-2"><strong>客先:</strong> {{ project.customer }}</div>
        </v-card>

        <!-- Delete Reason Input -->
        <v-textarea
          v-model="deleteReason"
          label="削除理由 *"
          placeholder="削除が必要な理由を詳しく入力してください（20文字以上）"
          variant="outlined"
          rows="4"
          :counter="500"
          :maxlength="500"
          :error-messages="reasonError"
          required
        ></v-textarea>

        <p class="text-caption text-grey mt-2">
          ※ 削除申請は工事安全推進課に送信され、承認後に削除されます
        </p>
      </v-card-text>

      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn
          color="default"
          variant="outlined"
          @click="handleClose"
          :disabled="isSubmitting"
          class="text-none"
        >
          <v-icon start>mdi-close</v-icon>
          キャンセル
        </v-btn>
        <v-btn
          color="error"
          variant="elevated"
          :disabled="!isValid"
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

<style scoped>
/* Add any custom styles if needed */
</style>
