<template>
  <!-- TODO: Implement DL-03-03 — 削除確認 / Delete Confirm (Hard Delete) -->
  <v-dialog
    :model-value="visible"
    max-width="500"
    @update:model-value="(val: boolean) => { if (!val) emit('cancel') }"
  >
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        工事削除確認
        <v-btn icon="mdi-close" variant="text" @click="emit('cancel')" />
      </v-card-title>
      <v-card-text>
        <div class="text-center text-grey pa-4">
          DL-03-03 DeleteConfirmDialog — Placeholder<br />
          Project: {{ projectCode }} / {{ projectName }}
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
// ==================== DL-03-03 — 削除確認 / Delete Confirm (Hard Delete) ====================
// Generated: 2026-03-21
// Parent screens: SC-03-01, SC-02-01, SC-03-08
// Purpose: Confirmation dialog for hard-deleting a DRAFT project. Irreversible operation.
//
// Elements (from SDD):
//   #1 warning_msg, #2 project_code, #3 project_name,
//   #4 btn_close_x, #5 btn_cancel, #6 btn_delete
//
// ACT Reference:
//   ACT-01: Dialog Open — populate from parent row data
//   ACT-02: Confirm Delete — API-03-05 DELETE /projects/{project_id}
//   ACT-03: Cancel/Close
//
// ====================================================================================

defineProps<{
  visible?: boolean
  projectId?: string
  projectCode?: string
  projectName?: string
}>()

const emit = defineEmits<{
  confirm: [projectId: string]
  cancel: []
}>()
</script>
