<script setup lang="ts">
/**
 * Section 1.1: 明治電機・人員割当 (Personnel Assignment)
 * 6 fields: Company, Sales, CPIC, CPIC Phone, CM, CM Phone
 */
import type { ProjectBasicInfo } from '../../entities/entities'

interface Props {
  modelValue: Partial<ProjectBasicInfo>
  errors: Record<string, string>
}

interface Emits {
  (e: 'update:modelValue', value: Partial<ProjectBasicInfo>): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const updateField = (field: keyof ProjectBasicInfo, value: any) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value
  })
}

// Mock data for dropdowns
const salesGroupOptions = ['第一営業', '第二営業', '第三営業', '技術部']
</script>

<template>
  <v-card elevation="2" class="mb-4">
    <v-card-title class="bg-grey-lighten-4">
      <span class="text-subtitle-1 font-weight-bold">【Section 1.1: 明治電機・人員割当】</span>
    </v-card-title>
    <v-card-text class="pa-6">
      <v-row>
        <!-- Company Name (Read-only) -->
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="modelValue.companyName || '明治電機工業株式会社'"
            label="会社名 *"
            variant="outlined"
            density="compact"
            readonly
            hide-details="auto"
          ></v-text-field>
        </v-col>

        <!-- Sales Group -->
        <v-col cols="12" md="6">
          <v-select
            :model-value="modelValue.salesGroup"
            :items="salesGroupOptions"
            label="セールス *"
            variant="outlined"
            density="compact"
            :error-messages="errors.salesGroup"
            @update:model-value="updateField('salesGroup', $event)"
          ></v-select>
        </v-col>

        <!-- Construction Person In Charge (CPIC) -->
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="modelValue.constructionPersonInCharge"
            label="工事担当者 (CPIC) *"
            variant="outlined"
            density="compact"
            placeholder="検索して選択"
            :error-messages="errors.constructionPersonInCharge"
            @update:model-value="updateField('constructionPersonInCharge', $event)"
          ></v-text-field>
        </v-col>

        <!-- CPIC Phone (Auto-fill) -->
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="modelValue.cpicPhone"
            label="工事担当者TEL *"
            variant="outlined"
            density="compact"
            placeholder="自動入力"
            :error-messages="errors.cpicPhone"
            @update:model-value="updateField('cpicPhone', $event)"
          ></v-text-field>
        </v-col>

        <!-- Construction Manager (CM) -->
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="modelValue.constructionManager"
            label="工事責任者 (CM) *"
            variant="outlined"
            density="compact"
            placeholder="検索して選択"
            :error-messages="errors.constructionManager"
            @update:model-value="updateField('constructionManager', $event)"
          ></v-text-field>
        </v-col>

        <!-- CM Phone (Auto-fill) -->
        <v-col cols="12" md="6">
          <v-text-field
            :model-value="modelValue.cmPhone"
            label="工事責任者TEL *"
            variant="outlined"
            density="compact"
            placeholder="自動入力"
            :error-messages="errors.cmPhone"
            @update:model-value="updateField('cmPhone', $event)"
          ></v-text-field>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>
