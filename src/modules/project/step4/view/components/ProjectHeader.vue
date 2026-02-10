<script setup lang="ts">
/**
 * Project Header Component
 * Displays auto-filled project information (4.0.1 ~ 4.0.10)
 */
import type { ProjectHeader } from '../../entities/entities'

interface Props {
  header: ProjectHeader
}

defineProps<Props>()
</script>

<template>
  <v-card elevation="2" class="mb-4 pa-4">
    <h3 class="text-h6 font-weight-bold mb-4">
      <v-icon start color="grey">mdi-information</v-icon>
      工事概要
    </h3>
    <v-card-text class="pa-0">
      <v-table class="project-header-table">
        <tbody>
          <tr>
            <td class="header-label">管理番号</td>
            <td class="header-value">{{ header.managementNumber }}</td>
            <td class="header-label">工事名称</td>
            <td class="header-value">{{ header.projectName }}</td>
            <td class="header-label">工事場所</td>
            <td class="header-value">{{ header.workLocation }}</td>
          </tr>
          <tr>
            <td class="header-label">柱位置</td>
            <td class="header-value">{{ header.workLocationPillar }}</td>
            <td class="header-label">安全管理者</td>
            <td class="header-value">{{ header.safetyManager }}</td>
            <td class="header-label">工期</td>
            <td class="header-value">{{ header.projectPeriod }}</td>
          </tr>
          <tr>
            <td class="header-label">作業責任者</td>
            <td class="header-value">{{ header.workSupervisor }}</td>
            <td class="header-label">作成日</td>
            <td class="header-value">{{ header.creationDate }}</td>
            <td class="header-label">工事責任者</td>
            <td class="header-value">{{ header.constructionManager }}</td>
          </tr>
          <tr>
            <td class="header-label">仕入先名</td>
            <td class="header-value">{{ header.vendorName }}</td>
            <td class="header-label">施工業者</td>
            <td class="header-value">{{ header.constructor }}</td>
            <td class="header-label"></td>
            <td class="header-value"></td>
          </tr>
        </tbody>
      </v-table>
    </v-card-text>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-header.scss';
</style>
