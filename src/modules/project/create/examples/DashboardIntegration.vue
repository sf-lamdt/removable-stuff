<script setup lang="ts">
/**
 * INTEGRATION EXAMPLE: How to use UI-011 in Dashboard (SC-02-01)
 * UI-011 is now REMOVED - merged into SC-03-01 Project Search & List
 * This shows how to integrate CreateProjectView into the Dashboard
 */
import { ref } from 'vue'
import { CreateProjectView } from '@/modules/project/create'

const createProjectRef = ref()

const handleCreateClick = () => {
  // Open the Create New Project modal
  createProjectRef.value?.openModal()
}
</script>

<template>
  <v-container>
    <!-- Dashboard Header -->
    <v-row class="mb-6">
      <v-col cols="12">
        <div class="d-flex justify-space-between align-center">
          <h1 class="text-h4 font-weight-bold">ダッシュボード</h1>

          <!-- CREATE NEW PROJECT BUTTON -->
          <v-btn
            color="black"
            size="large"
            prepend-icon="mdi-plus-circle"
            @click="handleCreateClick"
            class="text-none"
          >
            新規工事作成
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- Dashboard Content -->
    <v-row>
      <v-col cols="12">
        <v-alert type="info" variant="tonal">
          このボタンをクリックすると、UI-011 (REMOVED): Create New Project モーダルが開きます。
        </v-alert>
      </v-col>
    </v-row>

    <!-- Quick Action Cards Example -->
    <v-row>
      <v-col cols="12" md="4">
        <v-card hover @click="handleCreateClick" class="cursor-pointer">
          <v-card-title class="bg-primary text-white">
            <v-icon start>mdi-file-plus</v-icon>
            新規工事作成
          </v-card-title>
          <v-card-text class="pa-4">
            <p class="text-body-2">新しい工事申請を作成します（新規入力または複製）</p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card hover class="cursor-pointer">
          <v-card-title class="bg-info text-white">
            <v-icon start>mdi-file-document-outline</v-icon>
            一時保存中の工事
          </v-card-title>
          <v-card-text class="pa-4">
            <p class="text-h5 font-weight-bold">5件</p>
            <p class="text-body-2">編集を続けることができます</p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card hover class="cursor-pointer">
          <v-card-title class="bg-warning text-white">
            <v-icon start>mdi-clock-outline</v-icon>
            申請待ち
          </v-card-title>
          <v-card-text class="pa-4">
            <p class="text-h5 font-weight-bold">3件</p>
            <p class="text-body-2">承認申請が必要です</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- UI-011 (REMOVED): Create New Project Modal Component -->
    <!-- This component contains both CreateProjectModal and ProjectSelectionDialog -->
    <CreateProjectView ref="createProjectRef" />
  </v-container>
</template>

<style scoped lang="scss">
@use '@/assets/project/dashboard-integration.scss';
</style>
