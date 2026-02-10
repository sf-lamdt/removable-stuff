<template>
  <v-dialog v-model="model" max-width="520">
    <v-card>
      <v-card-title class="text-subtitle-1 font-weight-bold">出力形式を選択</v-card-title>
      <v-divider />
      <v-card-text>
        <v-radio-group v-model="picked" density="comfortable">
          <v-radio label="事業主控" value="OWNER_COPY" />
          <v-radio label="労働局提出用" value="LABOR_BUREAU" />
          <v-radio label="全部" value="ALL_THREE" />
        </v-radio-group>
      </v-card-text>

      <v-divider />
      <v-card-actions class="justify-end ga-2">
        <v-btn variant="outlined" @click="close">キャンセル</v-btn>
        <v-btn color="black" @click="confirm">確定</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { BatchFormat } from '../../entities/batchReports.entities'

interface Props {
  modelValue: boolean
}
interface Emits {
  (e: 'update:modelValue', v: boolean): void
  (e: 'confirm', v: BatchFormat): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const picked = ref<BatchFormat>('OWNER_COPY')

watch(
  () => props.modelValue,
  (open) => {
    if (open) picked.value = 'OWNER_COPY'
  }
)

const close = () => (model.value = false)
const confirm = () => {
  emit('confirm', picked.value)
  model.value = false
}
</script>
