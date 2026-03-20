<script setup lang="ts">
/**
 * ModalDialog — P-08-02 Base Modal Pattern
 *
 * Base modal dialog component for all DL-xx-xx dialogs.
 * Defines: overlay, title bar, close button, content slot, action button layout.
 * Button naming: [キャンセル] in modals (NOT [戻る]).
 *
 * Inherits: P-08-02 ACT-01, ACT-02, ACT-03, ACT-04.
 */
import { computed } from 'vue'
import { useAppDisplay } from '@/common/composables/useDisplay'
import type { DialogVariant, DialogSize } from '@/common/modules/modal-dialog'

// ==================== Props ====================

interface Props {
  /** v-model: open/close state */
  modelValue: boolean
  /** Dialog title (JP) */
  title: string
  /** Primary action button label (JP). Default: "OK" */
  primaryLabel?: string
  /** Cancel button label. Default: "キャンセル" */
  cancelLabel?: string
  /** Primary button style variant */
  variant?: DialogVariant
  /** Dialog width size */
  size?: DialogSize
  /** Prevent close on overlay click */
  persistent?: boolean
  /** Destructive dialog: overlay/escape disabled to prevent accidental dismissal */
  destructive?: boolean
  /** Loading: show spinner on primary button, disable it */
  loading?: boolean
  /** Disable primary button regardless of loading */
  disabled?: boolean
  /** Focus first input field on open (for forms). Default: false */
  focusFirstInput?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  primaryLabel: 'OK',
  cancelLabel: 'キャンセル',
  variant: 'default',
  size: 'medium',
  persistent: false,
  destructive: false,
  loading: false,
  disabled: false,
  focusFirstInput: false
})

// ==================== Emits ====================

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'primary'): void
}

const emit = defineEmits<Emits>()

// ==================== Responsive ====================
const { mobile, xs, sm } = useAppDisplay()

// ==================== Computed ====================

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const dialogMaxWidth = computed(() => {
  switch (props.size) {
    case 'small':
      return xs.value ? '100%' : '400px'
    case 'large':
      return xs.value ? '100%' : sm.value ? '90%' : '700px'
    default:
      return xs.value ? '100%' : sm.value ? '90%' : '500px'
  }
})

const isFullscreen = computed(() => mobile.value || xs.value)

/** Primary button color per variant */
const primaryColor = computed(() => {
  switch (props.variant) {
    case 'destructive':
      return 'error'
    case 'warning':
      return 'warning'
    default:
      return 'primary'
  }
})

/** Show cancel button — hidden only for toast variant (DL-08-04) */
const showCancelButton = computed(() => props.cancelLabel !== '')

/** Disable primary button when loading or explicitly disabled */
const isPrimaryDisabled = computed(
  () => props.loading || props.disabled
)

// ==================== Handlers ====================

/** Close dialog — emit to parent (which owns v-model) */
const handleClose = () => {
  emit('close')
  emit('update:modelValue', false)
}

/** Cancel button click = close */
const handleCancel = () => {
  handleClose()
}

/** Primary action button click */
const handlePrimary = () => {
  if (isPrimaryDisabled.value) return
  emit('primary')
}
</script>

<template>
  <v-dialog
    v-model="isOpen"
    :max-width="dialogMaxWidth"
    :fullscreen="isFullscreen"
    :persistent="persistent || destructive"
    :close-on-back="false"
    no-click-animation
    scrollable
    @update:model-value="(val) => !val && emit('close')"
  >
    <v-card class="modal-dialog-card">
      <!-- Title Bar -->
      <v-card-title class="modal-dialog-title">
        <span>{{ title }}</span>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          :aria-label="'閉じる'"
          @click="handleClose"
        />
      </v-card-title>

      <v-divider />

      <!-- Content Slot -->
      <v-card-text class="modal-dialog-content">
        <slot />
      </v-card-text>

      <v-divider />

      <!-- Action Buttons -->
      <v-card-actions class="modal-dialog-actions">
        <v-spacer />

        <!-- Cancel Button -->
        <v-btn
          v-if="showCancelButton"
          color="default"
          variant="outlined"
          size="large"
          class="text-none"
          :disabled="loading"
          @click="handleCancel"
        >
          {{ cancelLabel }}
        </v-btn>

        <!-- Primary Button -->
        <v-btn
          :color="primaryColor"
          variant="elevated"
          size="large"
          class="text-none"
          :loading="loading"
          :disabled="isPrimaryDisabled"
          @click="handlePrimary"
        >
          {{ primaryLabel }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/common/modal-dialog';
</style>
