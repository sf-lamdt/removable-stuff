<script setup lang="ts">
/**
 * Condition Builder Demo Page
 * Test drag-drop functionality with multiple pre-populated conditions
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ConditionBuilderCard from '@/modules/project/list/view/components/ConditionBuilderCard.vue'
import {
  createSearchCondition,
  type SearchCondition
} from '@/modules/project/list/entities/search.entities'

const router = useRouter()

// Pre-populate with multiple conditions for testing
const searchConditions = ref<SearchCondition[]>([
  // AND conditions
  createSearchCondition('projectCode', '25-0000*', 'and'),
  createSearchCondition('status', ['APPROVED', 'COMPLETED'], 'and'),
  createSearchCondition('constructionManager', '山田太郎', 'and'),
  createSearchCondition('department', '営業部', 'and'),

  // OR conditions
  createSearchCondition('customer', 'X株式会社', 'or'),
  createSearchCondition('customer', 'Y株式会社', 'or'),
  createSearchCondition('cpic', '田中次郎', 'or')
])

const searchMode = ref<'simple' | 'advanced'>('advanced')

const handleSearch = () => {
  console.log('🔍 Search triggered with conditions:', searchConditions.value)

  // Show alert with search logic
  const andConditions = searchConditions.value.filter((c) => c.zone === 'and')
  const orConditions = searchConditions.value.filter((c) => c.zone === 'or')

  let message = '検索条件:\n\n'

  if (andConditions.length > 0) {
    message += '【AND条件】(すべて一致):\n'
    andConditions.forEach((c) => {
      message += `  - ${c.label}: ${formatValue(c.value)}\n`
    })
    message += '\n'
  }

  if (orConditions.length > 0) {
    message += '【OR条件】(いずれか一致):\n'
    orConditions.forEach((c) => {
      message += `  - ${c.label}: ${formatValue(c.value)}\n`
    })
  }

  alert(message)
}

const handleClear = () => {
  searchConditions.value = []
  console.log('🗑️ Cleared all conditions')
}

const formatValue = (value: any): string => {
  if (Array.isArray(value)) {
    return value.join(', ')
  }
  return String(value)
}

const handleBack = () => {
  router.back()
}

// Add more sample conditions
const addSampleConditions = () => {
  searchConditions.value.push(
    createSearchCondition('projectName', 'データセンター', 'and'),
    createSearchCondition('startDate', '2025-01-01', 'and'),
    createSearchCondition('endDate', '2025-12-31', 'and')
  )
}

// Reset to default
const resetToDefault = () => {
  searchConditions.value = [
    createSearchCondition('projectCode', '25-0000*', 'and'),
    createSearchCondition('status', ['APPROVED', 'COMPLETED'], 'and'),
    createSearchCondition('customer', 'X株式会社', 'or'),
    createSearchCondition('customer', 'Y株式会社', 'or')
  ]
}
</script>

<template>
  <div class="condition-builder-demo pa-6">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold mb-2">検索条件ビルダー - デモ</h1>
        <p class="text-body-2 text-grey">
          条件カードをドラッグ&ドロップして AND/OR ゾーン間で移動できます
        </p>
      </div>
      <v-btn color="grey" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        戻る
      </v-btn>
    </div>

    <!-- Instructions Card -->
    <v-card variant="outlined" class="mb-4 pa-4 bg-blue-lighten-5">
      <div class="d-flex align-start gap-3">
        <v-icon color="blue" size="large">mdi-information</v-icon>
        <div>
          <h3 class="text-subtitle-1 font-weight-bold mb-2">使い方:</h3>
          <ul class="text-body-2">
            <li>条件カードの <v-icon size="small">mdi-drag</v-icon> アイコンをドラッグして移動</li>
            <li>AND ゾーン (青) = すべての条件に一致</li>
            <li>OR ゾーン (オレンジ) = いずれかの条件に一致</li>
            <li>カードの [×] ボタンで削除</li>
            <li>[検索] ボタンで検索ロジックを確認</li>
          </ul>
        </div>
      </div>
    </v-card>

    <!-- Action Buttons -->
    <div class="d-flex gap-2 mb-4">
      <v-btn
        color="black"
        variant="outlined"
        size="small"
        @click="addSampleConditions"
        class="text-none"
      >
        <v-icon start>mdi-plus</v-icon>
        サンプル条件を追加
      </v-btn>
      <v-btn color="grey" variant="outlined" size="small" @click="resetToDefault" class="text-none">
        <v-icon start>mdi-refresh</v-icon>
        デフォルトに戻す
      </v-btn>
      <v-spacer></v-spacer>
      <v-chip color="blue" variant="outlined">
        <v-icon start>mdi-counter</v-icon>
        条件数: {{ searchConditions.length }}
      </v-chip>
    </div>

    <!-- Condition Builder -->
    <ConditionBuilderCard
      v-model:conditions="searchConditions"
      v-model:mode="searchMode"
      @search="handleSearch"
      @clear="handleClear"
    />

    <!-- Current State Display -->
    <v-card variant="outlined" class="mt-4">
      <v-card-title class="bg-grey-lighten-4">
        <v-icon start>mdi-code-json</v-icon>
        現在の状態 (デバッグ用)
      </v-card-title>
      <v-card-text>
        <v-expansion-panels>
          <v-expansion-panel>
            <v-expansion-panel-title>
              <v-icon start>mdi-set-all</v-icon>
              AND条件 ({{ searchConditions.filter((c) => c.zone === 'and').length }}件)
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <pre class="text-caption">{{
                JSON.stringify(
                  searchConditions.filter((c) => c.zone === 'and'),
                  null,
                  2
                )
              }}</pre>
            </v-expansion-panel-text>
          </v-expansion-panel>

          <v-expansion-panel>
            <v-expansion-panel-title>
              <v-icon start>mdi-set-union</v-icon>
              OR条件 ({{ searchConditions.filter((c) => c.zone === 'or').length }}件)
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <pre class="text-caption">{{
                JSON.stringify(
                  searchConditions.filter((c) => c.zone === 'or'),
                  null,
                  2
                )
              }}</pre>
            </v-expansion-panel-text>
          </v-expansion-panel>

          <v-expansion-panel>
            <v-expansion-panel-title>
              <v-icon start>mdi-database</v-icon>
              全条件 ({{ searchConditions.length }}件)
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <pre class="text-caption">{{ JSON.stringify(searchConditions, null, 2) }}</pre>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-card-text>
    </v-card>

    <!-- Sample Conditions Reference -->
    <v-card variant="outlined" class="mt-4">
      <v-card-title class="bg-grey-lighten-4">
        <v-icon start>mdi-book-open-variant</v-icon>
        利用可能な条件タイプ
      </v-card-title>
      <v-card-text>
        <v-row dense>
          <v-col cols="12" md="6" lg="4" v-for="(meta, key) in propertyMetadata" :key="key">
            <v-card variant="outlined" class="pa-2">
              <div class="d-flex align-center gap-2">
                <v-icon :icon="meta.icon" size="small" color="grey"></v-icon>
                <div>
                  <div class="text-caption font-weight-bold">{{ meta.label }}</div>
                  <div class="text-caption text-grey">{{ meta.type }} / {{ meta.operator }}</div>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts">
import { PROPERTY_METADATA } from '@/modules/project/list/entities/search.entities'

export default {
  data() {
    return {
      propertyMetadata: PROPERTY_METADATA
    }
  }
}
</script>

<style scoped lang="scss">
@use '@/assets/project/condition-builder-demo.scss';
</style>
