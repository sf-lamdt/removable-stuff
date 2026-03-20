/** * DL-08-01: Action Confirmation Dialog (formerly UI-DLG-002) * Reusable confirmation modal for various actions * *
Variant A - Generic Confirmation: Standard OK/Cancel dialog * Variant B - Navigation with Unsaved
Changes: 3-button dialog (キャンセル, 一時保存, 破棄して戻る) */

<script setup lang="ts">
import { computed } from 'vue'
import { useAppDisplay } from '../composables/useDisplay'

type DialogVariant = 'generic' | 'unsaved-changes'

interface Props {
  modelValue: boolean
  // Variant A props
  actionName?: string // e.g., "キャンセル", "削除", "上書き保存"
  message?: string // Custom message, defaults to "{actionName}を実行しますか？"
  okText?: string
  cancelText?: string
  okColor?: string
  dangerous?: boolean // If true, uses warning/danger color
  // Variant selection
  variant?: DialogVariant // 'generic' (default) or 'unsaved-changes'
  /** Loading state: show spinner on confirm/save-draft buttons */
  loading?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  // Variant A events
  (e: 'confirm'): void
  (e: 'cancel'): void
  // Variant B events
  (e: 'save-draft'): void // 一時保存
  (e: 'discard'): void // 破棄して戻る
}

const props = withDefaults(defineProps<Props>(), {
  actionName: '',
  message: '',
  okText: 'OK',
  cancelText: 'キャンセル',
  okColor: 'black',
  dangerous: false,
  variant: 'generic',
  loading: false
})

const emit = defineEmits<Emits>()

// Responsive display
const { mobile, xs, sm } = useAppDisplay()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const isUnsavedChangesVariant = computed(() => props.variant === 'unsaved-changes')

const displayMessage = computed(() => {
  if (isUnsavedChangesVariant.value) {
    return '入力内容が保存されていません。\n保存せずに戻りますか？'
  }
  return props.message || (props.actionName ? `${props.actionName}を実行しますか？` : '')
})

const buttonColor = computed(() => {
  if (props.dangerous) return 'error'
  return props.okColor
})

// Responsive dialog width
const dialogMaxWidth = computed(() => {
  if (xs.value) return '100%'
  if (sm.value) return '90%'
  return '500px'
})

const isFullscreen = computed(() => mobile.value || xs.value)

// Variant A handlers
const handleConfirm = () => {
  emit('confirm')
  emit('update:modelValue', false)
}

const handleCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}

// Variant B handlers
const handleSaveDraft = () => {
  emit('save-draft')
  emit('update:modelValue', false)
}

const handleDiscard = () => {
  emit('discard')
  emit('update:modelValue', false)
}

const handleCancelUnsaved = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog
    v-model="isOpen"
    :max-width="dialogMaxWidth"
    :fullscreen="isFullscreen"
    persistent
  >
    <v-card>
      <!-- Header -->
      <v-card-title class="modal-dialog-title">
        <div class="d-flex align-center">
          <v-icon :color="dangerous ? 'warning' : 'primary'" class="mr-2">
            {{ dangerous ? 'mdi-alert-circle' : 'mdi-help-circle' }}
          </v-icon>
          確認
        </div>
        <v-btn icon="mdi-close" variant="text" size="small" @click="handleCancel"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Message -->
      <v-card-text class="modal-dialog-content">
        <div class="text-body-1" style="white-space: pre-line">
          {{ displayMessage }}
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="modal-dialog-actions">
        <!-- Variant A: Generic Confirmation (2 buttons) -->
        <template v-if="!isUnsavedChangesVariant">
          <v-spacer></v-spacer>

          <!-- Cancel Button -->
          <v-btn
            color="default"
            variant="outlined"
            size="large"
            :disabled="loading"
            @click="handleCancel"
            class="text-none"
          >
            {{ cancelText }}
          </v-btn>

          <!-- Confirm Button -->
          <v-btn
            :color="buttonColor"
            variant="elevated"
            size="large"
            :loading="loading"
            @click="handleConfirm"
            class="text-none"
          >
            {{ okText }}
          </v-btn>
        </template>

        <!-- Variant B: Unsaved Changes (3 buttons) -->
        <template v-else>
          <v-btn
            color="default"
            variant="outlined"
            size="large"
            :disabled="loading"
            @click="handleCancelUnsaved"
            class="text-none"
          >
            キャンセル
          </v-btn>

          <v-spacer></v-spacer>

          <v-btn
            color="grey"
            variant="outlined"
            size="large"
            :loading="loading"
            @click="handleSaveDraft"
            class="text-none"
          >
            一時保存
          </v-btn>

          <v-btn
            color="error"
            variant="elevated"
            size="large"
            :disabled="loading"
            @click="handleDiscard"
            class="text-none"
          >
            破棄して戻る
          </v-btn>
        </template>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/common/modal-dialog';
</style>
