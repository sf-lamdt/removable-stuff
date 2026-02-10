<script setup lang="ts">
/**
 * UI-022: Version Detail View
 * Read-only version snapshot
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { formatCurrency } from '@/common/helpers/helpers'
import { useVersionDetailController } from '../controller/controller'

const route = useRoute()
const versionDetailController = useVersionDetailController()

const { versionDetail, isLoading } = storeToRefs(versionDetailController)
const { initialize, handleClose } = versionDetailController

onMounted(() => {
  const projectCode = route.params.projectCode as string
  const version = parseInt(route.params.version as string)
  if (projectCode && version) {
    void initialize(projectCode, version)
  }
})
</script>

<template>
  <div class="version-detail-container">
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else-if="versionDetail">
      <!-- Header with Version Badge -->
      <div class="d-flex justify-space-between align-center mb-6">
        <div>
          <h1 class="text-h4 font-weight-bold">
            {{ versionDetail.projectName }} Version {{ versionDetail.version }}
            <v-chip color="grey" size="small" class="ml-2">Baseline</v-chip>
          </h1>
          <p class="text-body-2 text-grey-darken-1 mt-1">
            工事コード: {{ versionDetail.projectCode }}
            <v-chip color="grey" size="small" class="ml-2">
              <v-icon start size="small">mdi-lock</v-icon>
              読み取り専用
            </v-chip>
          </p>
        </div>
        <v-btn color="default" variant="outlined" @click="handleClose" class="text-none">
          <v-icon start>mdi-close</v-icon>
          閉じる
        </v-btn>
      </div>

      <!-- Project Info Section -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-primary text-white">
          <v-icon start>mdi-file-document</v-icon>
          工事情報 (Version {{ versionDetail.version }})
        </v-card-title>
        <v-card-text class="pa-4">
          <v-row>
            <v-col cols="12" md="6">
              <v-table density="compact">
                <tbody>
                  <tr>
                    <td class="font-weight-bold" style="width: 150px">工事コード</td>
                    <td>{{ versionDetail.projectCode }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事名称</td>
                    <td>{{ versionDetail.projectName }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">客先</td>
                    <td>{{ versionDetail.customer }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事場所</td>
                    <td>{{ versionDetail.location }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事期間</td>
                    <td>{{ versionDetail.startDate }} ~ {{ versionDetail.endDate }}</td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>
            <v-col cols="12" md="6">
              <v-table density="compact">
                <tbody>
                  <tr>
                    <td class="font-weight-bold" style="width: 150px">請負金額</td>
                    <td>{{ formatCurrency(versionDetail.contractAmount) }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">営業担当</td>
                    <td>{{ versionDetail.salesPerson }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事責任者</td>
                    <td>{{ versionDetail.constructionManager }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">作成日時</td>
                    <td>{{ versionDetail.createdAt.toLocaleString('ja-JP') }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">承認日時</td>
                    <td>{{ versionDetail.approvedAt?.toLocaleString('ja-JP') || '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <!-- RA Summary (if FULL_RA) -->
      <v-card v-if="versionDetail.raMode === 'FULL_RA'" elevation="2" class="mb-4">
        <v-card-title class="bg-info text-white">
          <v-icon start>mdi-shield-check</v-icon>
          RA概要 (Version {{ versionDetail.version }})
        </v-card-title>
        <v-card-text class="pa-4">
          <v-row>
            <v-col cols="12" md="4">
              <v-card variant="outlined">
                <v-card-text class="text-center">
                  <div class="text-h3 text-primary">{{ versionDetail.preconditionCount }}</div>
                  <div class="text-caption">前提条件</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card variant="outlined">
                <v-card-text class="text-center">
                  <div class="text-h3 text-warning">{{ versionDetail.workProcessCount }}</div>
                  <div class="text-caption">作業工程</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card variant="outlined">
                <v-card-text class="text-center">
                  <div class="text-h3 text-error">{{ versionDetail.hazardRiskCount }}</div>
                  <div class="text-caption">危険源リスク</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <!-- Info Banner -->
      <v-alert type="info" variant="tonal" class="mb-4">
        <div class="d-flex align-center">
          <v-icon start>mdi-information</v-icon>
          <div>
            これは Version {{ versionDetail.version }} のスナップショット（読み取り専用）です。
            編集はできません。
          </div>
        </div>
      </v-alert>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/version-detail.scss';
</style>
