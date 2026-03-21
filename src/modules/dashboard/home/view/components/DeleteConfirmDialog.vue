<script setup lang="ts">
/**
 * DL-03-03: Delete Confirmation (formerly UI-DLG-001)
 * For DRAFT/AWAITING projects only
 */
import { computed } from 'vue'

interface Props {
  modelValue: boolean
  projectCode: string
  projectName?: string
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const handleConfirm = () => {
  emit('confirm')
  emit('update:modelValue', false)
}

const handleCancel = () => {
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog v-model="isOpen" max-width="500px" persistent>
    <v-card>
      <!-- Header -->
      <v-card-title class="text-h6 pa-4 bg-error text-white">
        <v-icon color="white" class="mr-2">mdi-alert-circle</v-icon>
        工事申請情報削除
      </v-card-title>

      <v-divider></v-divider>

      <!-- Message -->
      <v-card-text class="pa-6">
        <div class="text-body-1 mb-4">
          工事コード <strong>{{ projectCode }}</strong> の申請情報を削除しますか？
        </div>
        <div v-if="projectName" class="text-body-2 text-grey-darken-1 mb-4">
          工事名称: {{ projectName }}
        </div>
        <v-alert type="warning" variant="tonal" density="compact" class="mt-4">
          <strong>この操作は取り消せません</strong>
        </v-alert>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>

        <!-- Cancel Button -->
        <v-btn
          color="default"
          variant="outlined"
          size="large"
          @click="handleCancel"
          class="text-none"
        >
          キャンセル
        </v-btn>

        <!-- Delete Button -->
        <v-btn
          color="error"
          variant="elevated"
          size="large"
          @click="handleConfirm"
          class="text-none"
        >
          <v-icon start>mdi-delete</v-icon>
          削除
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/dashboard/delete-confirm-dialog.scss';
</style>
