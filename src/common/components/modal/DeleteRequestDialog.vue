<script setup lang="ts">
/**
 * DeleteRequestDialog — DL-08-02 (P-08-02 Destructive Variant)
 *
 * 2-stage delete request dialog for AWAITING_SUBMISSION or APPROVED projects.
 * Requires: project context, deletion reason (1-500 chars).
 * Inherits: P-08-02 destructive variant (overlay/escape disabled).
 *
 * ACT-01: Dialog Open
 * ACT-02: Confirm (Submit Delete Request)
 * ACT-03: Cancel
 */
import { ref, watch, nextTick, computed } from 'vue'
import { useAppDisplay } from '@/common/composables/useDisplay'
import type { DeleteRequestContext } from '@/common/modules/modal-dialog'
import {
  DIALOG_TITLES,
  DELETE_REQUEST_LIMITS,
  DIALOG_ERROR_MESSAGES
} from '@/common/modules/modal-dialog'

// ==================== Props ====================

interface Props {
  modelValue: boolean
  /** Project context from parent SC-03-08 */
  context: DeleteRequestContext | null
  /** Loading state from parent (API call in progress) */
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

// ==================== Emits ====================

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', reason: string): void
  (e: 'cancel'): void
}

const emit = defineEmits<Emits>()

// ==================== State ====================
const { mobile, xs, sm } = useAppDisplay()

const reason = ref('')
const reasonError = ref<string | null>(null)
const reasonInputRef = ref<HTMLTextAreaElement | null>(null)

// ==================== Computed ====================

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const dialogMaxWidth = computed(() => {
  if (xs.value) return '100%'
  if (sm.value) return '90%'
  return '560px'
})

const isFullscreen = computed(() => mobile.value || xs.value)

const reasonLength = computed(() => reason.value.length)
const isOverLimit = computed(() => reasonLength.value > DELETE_REQUEST_LIMITS.reasonMaxLength)

// ==================== Lifecycle ====================

/** Focus reason textarea when dialog opens */
watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      reason.value = ''
      reasonError.value = null
      await nextTick()
      reasonInputRef.value?.focus()
    }
  }
)

// ==================== Validation ====================

const validateReason = (): boolean => {
  const trimmed = reason.value.trim()

  if (trimmed.length === 0) {
    reasonError.value = DIALOG_ERROR_MESSAGES.DELETE_REASON_REQUIRED
    return false
  }

  if (trimmed.length > DELETE_REQUEST_LIMITS.reasonMaxLength) {
    reasonError.value = DIALOG_ERROR_MESSAGES.DELETE_REASON_MAX_LENGTH
    return false
  }

  reasonError.value = null
  return true
}

// ==================== Handlers ====================

const handleSubmit = () => {
  if (!validateReason()) return
  emit('submit', reason.value.trim())
}

const handleCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}

/** Sync reason error from parent (API validation errors) */
const handleReasonInput = () => {
  if (reasonError.value) {
    // Re-validate as user types to clear error
    const trimmed = reason.value.trim()
    if (trimmed.length > 0 && trimmed.length <= DELETE_REQUEST_LIMITS.reasonMaxLength) {
      reasonError.value = null
    }
  }
}
</script>

<template>
  <v-dialog
    v-model="isOpen"
    :max-width="dialogMaxWidth"
    :fullscreen="isFullscreen"
    persistent
    no-click-animation
    scrollable
  >
    <v-card>
      <!-- Title Bar -->
      <v-card-title class="modal-dialog-title">
        <span>{{ DIALOG_TITLES.deleteRequest }}</span>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          :aria-label="'閉じる'"
          @click="handleCancel"
        />
      </v-card-title>

      <v-divider />

      <!-- Content -->
      <v-card-text class="modal-dialog-content">
        <!-- Project Info -->
        <div v-if="context" class="delete-request-info mb-4">
          <div class="info-row">
            <span class="info-label">工事コード</span>
            <span class="info-value">{{ context.projectCode }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">工事名称</span>
            <span class="info-value">{{ context.projectName }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">現在のステータス</span>
            <v-chip size="small" :color="context.projectStatus === 'APPROVED' ? 'success' : 'warning'">
              {{ context.projectStatus }}
            </v-chip>
          </div>
        </div>

        <!-- Info Message -->
        <div class="info-message mb-4">
          <v-icon icon="mdi-information" size="small" class="mr-1" />
          {{ DIALOG_ERROR_MESSAGES.DELETE_REASON_REQUIRED.replace('を入力してください。', 'が必要です。') }}
          {{ ' ' }}
          2段階の承認が必要です。
        </div>

        <!-- Reason Textarea -->
        <div class="reason-field">
          <label class="reason-label">
            削除理由
            <span class="required-mark">*</span>
          </label>
          <v-textarea
            v-model="reason"
            ref="reasonInputRef"
            :error="!!reasonError || isOverLimit"
            :error-messages="reasonError || (isOverLimit ? DIALOG_ERROR_MESSAGES.DELETE_REASON_MAX_LENGTH : '')"
            placeholder="削除理由を入力してください。"
            rows="4"
            counter
            :maxlength="DELETE_REQUEST_LIMITS.reasonMaxLength + 10"
            variant="outlined"
            hide-details="auto"
            class="reason-textarea"
            @input="handleReasonInput"
          />
          <div class="reason-hint">
            {{ reasonLength }} / {{ DELETE_REQUEST_LIMITS.reasonMaxLength }}文字
          </div>
        </div>
      </v-card-text>

      <v-divider />

      <!-- Actions -->
      <v-card-actions class="modal-dialog-actions">
        <v-spacer />
        <v-btn
          color="default"
          variant="outlined"
          size="large"
          class="text-none"
          :disabled="loading"
          @click="handleCancel"
        >
          {{ 'キャンセル' }}
        </v-btn>
        <v-btn
          color="error"
          variant="elevated"
          size="large"
          class="text-none"
          :loading="loading"
          @click="handleSubmit"
        >
          {{ '申請' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/common/modal-dialog';

.delete-request-info {
  padding: 12px;
  background: rgb(var(--v-theme-surface));
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.info-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;

  &:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  }
}

.info-label {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.6);
  min-width: 120px;
  font-weight: 500;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
}

.info-message {
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.7);
  padding: 10px 12px;
  background: rgba(var(--v-theme-primary), 0.06);
  border-radius: 6px;
  line-height: 1.5;
}

.reason-field {
  margin-top: 8px;
}

.reason-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 6px;
  color: rgba(0, 0, 0, 0.87);
}

.required-mark {
  color: rgb(var(--v-theme-error));
  margin-left: 2px;
}

.reason-textarea {
  font-size: 14px;
}

.reason-hint {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.5);
  text-align: right;
  margin-top: 4px;
}
</style>
