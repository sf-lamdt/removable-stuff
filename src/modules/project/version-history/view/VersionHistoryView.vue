<script setup lang="ts">
/**
 * UI-021: Version History
 * Main view component
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useVersionHistoryController } from '../controller/controller'
import {
  VERSION_TABLE_HEADERS,
  STATUS_LABELS,
  STATUS_COLORS
} from '../consts/version-history.constants'

const route = useRoute()
const versionHistoryController = useVersionHistoryController()

const { projectCode, projectName, versions, isLoading } = storeToRefs(versionHistoryController)
const { initialize, handleViewDetail, handleClose } = versionHistoryController

onMounted(() => {
  const code = route.params.projectCode as string
  if (code) {
    void initialize(code)
  }
})
</script>

<template>
  <div class="version-history-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">バージョン履歴</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          工事コード: {{ projectCode }} - {{ projectName }}
        </p>
      </div>
      <v-btn color="default" variant="outlined" @click="handleClose" class="text-none">
        <v-icon start>mdi-close</v-icon>
        閉じる
      </v-btn>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Version Table -->
    <v-card v-else elevation="2">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-history</v-icon>
        バージョン一覧 ({{ versions.length }} 件)
      </v-card-title>
      <v-card-text class="pa-0">
        <v-table>
          <thead>
            <tr>
              <th
                v-for="header in VERSION_TABLE_HEADERS"
                :key="header.key"
                :style="{ width: header.width }"
              >
                {{ header.title }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in versions" :key="version.version">
              <td class="font-weight-bold">v{{ version.version }}</td>
              <td>{{ version.createdAt.toLocaleDateString('ja-JP') }}</td>
              <td>{{ version.approvedAt?.toLocaleDateString('ja-JP') || '-' }}</td>
              <td>{{ version.pic }}</td>
              <td>{{ version.constructionManager }}</td>
              <td>
                <div class="d-flex flex-wrap gap-1">
                  <v-chip
                    v-for="(approver, index) in version.approvers"
                    :key="index"
                    size="small"
                    variant="outlined"
                  >
                    {{ approver }}
                  </v-chip>
                </div>
              </td>
              <td>
                <v-chip :color="STATUS_COLORS[version.status]" size="small">
                  {{ STATUS_LABELS[version.status] }}
                </v-chip>
              </td>
              <td>
                <v-btn
                  size="small"
                  color="black"
                  variant="text"
                  @click="handleViewDetail(version)"
                  class="text-none"
                >
                  詳細表示
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/version-history.scss';
</style>
