<script setup lang="ts">
/**
 * Personnel Input Dialog Component
 */
import { ref, watch, computed } from 'vue'

interface Props {
  modelValue: boolean
  selectedDate: string | null
  currentCount: number
  quickOptions: number[]
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'update-count', dateString: string, count: number): void
  (e: 'clear-count', dateString: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const personnelCount = ref(0)

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal) {
      personnelCount.value = props.currentCount
    }
  }
)

watch(
  () => props.currentCount,
  (newVal) => {
    personnelCount.value = newVal
  }
)

const handleConfirm = () => {
  if (props.selectedDate) {
    emit('update-count', props.selectedDate, personnelCount.value)
  }
  emit('update:modelValue', false)
}

const handleClear = () => {
  if (props.selectedDate) {
    emit('clear-count', props.selectedDate)
  }
  emit('update:modelValue', false)
}

const handleQuickSelect = (count: number) => {
  personnelCount.value = count
}

const formattedDate = computed(() => {
  if (!props.selectedDate) return ''
  const date = new Date(props.selectedDate)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short'
  })
})

const incrementCount = () => {
  if (personnelCount.value < 999) {
    personnelCount.value++
  }
}

const decrementCount = () => {
  if (personnelCount.value > 0) {
    personnelCount.value--
  }
}
</script>

<template>
  <v-dialog v-model="isOpen" max-width="500px" persistent>
    <v-card>
      <!-- Header -->
      <v-card-title class="bg-primary text-white">
        <div class="d-flex justify-space-between align-center">
          <span>作業人員数の設定</span>
          <v-btn icon="mdi-close" variant="text" color="white" @click="isOpen = false"></v-btn>
        </div>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6">
        <!-- Selected Date Display -->
        <div class="mb-4">
          <v-icon color="black" size="small">mdi-calendar</v-icon>
          <span class="ml-2 text-body-1 font-weight-bold">{{ formattedDate }}</span>
        </div>

        <!-- Personnel Count Input -->
        <div class="mb-6">
          <label class="text-body-2 font-weight-bold mb-2 d-block">作業人員数</label>
          <div class="d-flex align-center gap-2">
            <v-btn
              icon="mdi-minus"
              size="small"
              color="black"
              variant="outlined"
              @click="decrementCount"
              :disabled="personnelCount <= 0"
            ></v-btn>
            <v-text-field
              v-model.number="personnelCount"
              type="number"
              variant="outlined"
              density="compact"
              min="0"
              max="999"
              suffix="名"
              class="flex-1"
              hide-details
            ></v-text-field>
            <v-btn
              icon="mdi-plus"
              size="small"
              color="black"
              variant="outlined"
              @click="incrementCount"
              :disabled="personnelCount >= 999"
            ></v-btn>
          </div>
        </div>

        <!-- Quick Select Buttons -->
        <div class="mb-4">
          <label class="text-body-2 font-weight-bold mb-2 d-block">クイック設定</label>
          <div class="d-flex flex-wrap gap-2">
            <v-btn
              v-for="option in quickOptions"
              :key="option"
              size="small"
              variant="outlined"
              :color="personnelCount === option ? 'primary' : 'default'"
              @click="handleQuickSelect(option)"
              class="text-none"
            >
              {{ option }}名
            </v-btn>
          </div>
        </div>

        <!-- Current Count Info -->
        <v-alert
          v-if="currentCount > 0 && currentCount !== personnelCount"
          type="info"
          variant="tonal"
          density="compact"
        >
          現在の設定: {{ currentCount }}名
        </v-alert>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-btn
          v-if="currentCount > 0"
          color="black"
          variant="outlined"
          @click="handleClear"
          class="text-none"
        >
          <v-icon start>mdi-delete</v-icon>
          クリア
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn color="default" variant="outlined" @click="isOpen = false" class="text-none">
          キャンセル
        </v-btn>
        <v-btn color="black" variant="elevated" @click="handleConfirm" class="text-none">
          <v-icon start>mdi-check</v-icon>
          設定
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/personnel-input-dialog.scss';
</style>
