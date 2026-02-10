<template>
  <div class="empty-state-demo pa-5">
    <h1 class="text-h1 mb-lg">Empty State Component Examples</h1>

    <!-- Example 1: Basic Empty State -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">1. Basic Empty State</v-card-title>
      <v-card-text>
        <EmptyState message="データがありません" />
      </v-card-text>
    </v-card>

    <!-- Example 2: With Title and Description -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">2. With Title and Description</v-card-title>
      <v-card-text>
        <EmptyState
          icon="mdi-folder-open-outline"
          title="プロジェクトがありません"
          message="新しいプロジェクトを作成してください"
          description="プロジェクトを作成すると、ここに表示されます"
        />
      </v-card-text>
    </v-card>

    <!-- Example 3: With Action Button -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">3. With Action Button</v-card-title>
      <v-card-text>
        <EmptyState
          icon="mdi-folder-plus-outline"
          message="プロジェクトがありません"
          description="新しいプロジェクトを作成してください"
          action-text="新規作成"
          action-icon="mdi-plus"
          @action="handleCreateProject"
        />
      </v-card-text>
    </v-card>

    <!-- Example 4: Using Presets -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">4. Using Presets</v-card-title>
      <v-card-text>
        <div class="mb-md">
          <v-select
            v-model="selectedPreset"
            :items="presetOptions"
            label="Select Preset"
            variant="outlined"
            density="compact"
          />
        </div>
        <EmptyState v-bind="currentPreset" @action="handlePresetAction" />
      </v-card-text>
    </v-card>

    <!-- Example 5: Size Variants -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">5. Size Variants</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="4">
            <h3 class="text-h3 mb-md">Small</h3>
            <EmptyState size="small" icon="mdi-inbox-outline" message="データなし" />
          </v-col>
          <v-col cols="4">
            <h3 class="text-h3 mb-md">Medium (Default)</h3>
            <EmptyState size="medium" icon="mdi-inbox-outline" message="データがありません" />
          </v-col>
          <v-col cols="4">
            <h3 class="text-h3 mb-md">Large</h3>
            <EmptyState
              size="large"
              icon="mdi-inbox-outline"
              message="データがありません"
              description="データが見つかりませんでした"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Example 6: Different States -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">6. Different States</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="6">
            <h3 class="text-h3 mb-md">No Search Results</h3>
            <EmptyState
              icon="mdi-magnify"
              message="検索結果がありません"
              description="検索条件を変更して再度お試しください"
            />
          </v-col>
          <v-col cols="6">
            <h3 class="text-h3 mb-md">Error State</h3>
            <EmptyState
              icon="mdi-alert-circle-outline"
              icon-color="error"
              message="データの読み込みに失敗しました"
              description="ページを再読み込みしてください"
              action-text="再読み込み"
              action-icon="mdi-refresh"
              action-color="error"
              @action="handleReload"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Example 7: Custom Slot -->
    <v-card class="shadow-card rounded-card mb-lg">
      <v-card-title class="text-h2">7. With Custom Content</v-card-title>
      <v-card-text>
        <EmptyState
          icon="mdi-information-outline"
          message="カスタムコンテンツの例"
          description="スロットを使用して追加のコンテンツを表示できます"
        >
          <v-alert type="info" variant="tonal" class="mt-4">
            これはカスタムスロットのコンテンツです
          </v-alert>
        </EmptyState>
      </v-card-text>
    </v-card>

    <!-- Snackbar for actions -->
    <v-snackbar v-model="snackbar" :timeout="2000" color="success">
      {{ snackbarMessage }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import EmptyState from '@/common/components/EmptyState.vue'
import { EMPTY_STATE_PRESETS, getEmptyStatePreset } from '@/common/const/empty-state-presets'

const snackbar = ref(false)
const snackbarMessage = ref('')

// Preset selection
const selectedPreset = ref('NO_PROJECTS')
const presetOptions = Object.keys(EMPTY_STATE_PRESETS).map((key) => ({
  value: key,
  title: key.replace(/_/g, ' ')
}))

const currentPreset = computed(() => getEmptyStatePreset(selectedPreset.value))

// Action handlers
const handleCreateProject = () => {
  snackbarMessage.value = '新規プロジェクト作成画面を開きます'
  snackbar.value = true
}

const handlePresetAction = () => {
  snackbarMessage.value = `${selectedPreset.value} 操作 が実行されました`
  snackbar.value = true
}

const handleReload = () => {
  snackbarMessage.value = 'ページを再読み込みします'
  snackbar.value = true
  setTimeout(() => {
    window.location.reload()
  }, 1000)
}
</script>

<style scoped lang="scss">
@use '@/assets/common/empty-state-demo.scss';
</style>
