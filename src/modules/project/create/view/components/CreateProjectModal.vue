<script setup lang="ts">
import { computed } from 'vue'
import type { CreateProjectOption } from '../../entities/entities'

interface Props {
  modelValue: boolean
  options: CreateProjectOption[]
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'create-blank'): void
  (e: 'create-copy'): void
  (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const handleOptionClick = (option: CreateProjectOption) => {
  if (option.type === 'blank') {
    emit('create-blank')
  } else if (option.type === 'copy') {
    emit('create-copy')
  }
}

const handleCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog v-model="isOpen" max-width="600px" persistent>
    <v-card>
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center bg-primary">
        <span class="text-h6 text-white">新規工事申請の作成</span>
        <v-btn icon="mdi-close" variant="text" color="white" @click="handleCancel"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6">
        <p class="text-body-1 mb-6">作成方法を選択してください</p>

        <v-row>
          <v-col v-for="option in options" :key="option.type" cols="12" sm="6">
            <v-card
              class="option-card pa-4 text-center"
              :color="option.color"
              variant="outlined"
              hover
              @click="handleOptionClick(option)"
            >
              <v-icon :icon="option.icon" size="64" :color="option.color" class="mb-3"></v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">{{ option.label }}</h3>
              <p class="text-body-2 text-grey-darken-1">{{ option.description }}</p>
            </v-card>
          </v-col>
        </v-row>

        <!-- Info Alert -->
        <v-alert type="info" variant="tonal" density="compact" class="mt-6">
          <strong>新規入力:</strong> すべての情報を新しく入力して工事申請を作成します。<br />
          <strong>複製:</strong> 既存の工事申請をコピーして、一部を変更して作成します。
        </v-alert>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn
          color="default"
          variant="outlined"
          prepend-icon="mdi-close"
          @click="handleCancel"
          class="text-none"
        >
          キャンセル
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/create-project-modal.scss';
</style>
