<script setup lang="ts">
import { useRaMasterDeleteController } from '../../../controller/delete/raMasterDelete.controller'

const del = useRaMasterDeleteController()
</script>

<template>
  <v-dialog v-model="del.isOpen" max-width="560">
    <v-card>
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        {{ del.dialogTitle }}
        <v-btn icon="mdi-close" variant="text" :disabled="del.isDeleting" @click="del.close" />
      </v-card-title>

      <v-divider />

      <v-card-text>
        <div class="text-body-1 mb-3">
          {{ del.dialogMessage }}
        </div>

        <!-- Warning always -->
        <v-alert type="warning" variant="tonal" density="comfortable" class="mb-3">
          参照している工事がある場合、削除できません
        </v-alert>

        <v-alert
          v-if="del.errorMessage"
          type="error"
          variant="tonal"
          density="comfortable"
          class="mb-2"
        >
          {{ del.errorMessage }}
          <div v-if="del.referencedCount && del.referencedCount > 0" class="text-caption mt-1">
            参照数: {{ del.referencedCount }}
          </div>
        </v-alert>

        <div class="text-caption text-grey-darken-1">
          ※ v4.5: ここはモック（後でAPI接続して Soft delete に差し替え）
        </div>
      </v-card-text>

      <v-divider />

      <v-card-actions class="justify-end">
        <v-btn variant="text" :disabled="del.isDeleting" @click="del.close">キャンセル</v-btn>
        <v-btn color="error" :loading="del.isDeleting" @click="del.confirmDelete">削除</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
