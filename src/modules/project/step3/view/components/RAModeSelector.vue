<script setup lang="ts">
/**
 * RA Mode Selector Component
 * Radio button selection for RA mode
 */
import type { RAMode, RAModeOption } from '../../entities/entities'

interface Props {
  selectedMode: RAMode
  options: RAModeOption[]
}

interface Emits {
  (e: 'select', mode: RAMode): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const handleSelect = (mode: RAMode) => {
  emit('select', mode)
}

const isSelected = (mode: RAMode) => {
  return props.selectedMode === mode
}
</script>

<template>
  <v-card elevation="2" class="pa-4">
    <h3 class="text-h6 font-weight-bold mb-4">
      <v-icon start color="grey">mdi-shield-check-outline</v-icon>
      RA方式の選択
    </h3>

    <v-alert type="info" variant="tonal" density="compact" class="mb-4">
      リスクアセスメント（RA）の実施方式を選択してください
    </v-alert>

    <v-radio-group :model-value="selectedMode" @update:model-value="handleSelect">
      <div class="d-flex gap-4">
        <div v-for="option in options" :key="String(option.value)" class="flex-1">
          <v-card
            :variant="isSelected(option.value) ? 'flat' : 'outlined'"
            :class="[
              'ra-mode-card',
              {
                selected: isSelected(option.value),
                'bg-black': isSelected(option.value)
              }
            ]"
            @click="handleSelect(option.value)"
          >
            <v-card-text class="pa-4">
              <div class="d-flex align-start">
                <!-- Radio Button -->
                <v-radio
                  :value="option.value"
                  :color="isSelected(option.value) ? 'white' : 'black'"
                  class="mr-3"
                ></v-radio>

                <!-- Content -->
                <div class="flex-1">
                  <!-- Title with Icon -->
                  <div class="d-flex align-center mb-2">
                    <v-icon
                      :icon="option.icon"
                      :color="isSelected(option.value) ? 'white' : 'black'"
                      size="large"
                      class="mr-2"
                    ></v-icon>
                    <h4
                      class="text-h6 font-weight-bold"
                      :class="{ 'text-white': isSelected(option.value) }"
                    >
                      {{ option.label }}
                    </h4>
                  </div>

                  <!-- Description -->
                  <p
                    class="text-body-2 mb-2"
                    :class="{
                      'text-white': isSelected(option.value),
                      'text-grey-darken-1': !isSelected(option.value)
                    }"
                  >
                    {{ option.description }}
                  </p>

                  <!-- Next Step Info -->
                  <v-chip
                    :color="isSelected(option.value) ? 'white' : 'grey-lighten-2'"
                    :text-color="isSelected(option.value) ? 'black' : 'grey-darken-2'"
                    :variant="isSelected(option.value) ? 'flat' : 'flat'"
                    size="small"
                    class="mt-2"
                  >
                    <v-icon start size="small">mdi-arrow-right</v-icon>
                    {{ option.nextStep }}
                  </v-chip>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </div>
      </div>
    </v-radio-group>

    <!-- Validation Error -->
    <v-alert v-if="!selectedMode" type="warning" variant="tonal" density="compact" class="mt-4">
      <v-icon start>mdi-alert</v-icon>
      RA方式を選択してください
    </v-alert>

    <!-- Selected Info -->
    <v-alert v-else type="success" variant="tonal" density="compact" class="mt-4">
      <v-icon start>mdi-check-circle</v-icon>
      選択中: <strong>{{ options.find((opt) => opt.value === selectedMode)?.label }}</strong>
    </v-alert>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/ra-mode-selector.scss';
</style>
