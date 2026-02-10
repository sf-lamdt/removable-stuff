<script setup lang="ts">
/**
 * UI-011: Create New Project
 * Main view component that orchestrates the create project flow
 */
import { storeToRefs } from 'pinia'
import { useCreateProjectController } from '../controller/controller'
import CreateProjectModal from './components/CreateProjectModal.vue'
import ProjectSelectionDialog from './components/ProjectSelectionDialog.vue'

const createProjectController = useCreateProjectController()

const { showModal, showCopyDialog, createOptions } = storeToRefs(createProjectController)

const { openModal, closeModal, handleCreateBlank, handleCreateCopy, closeCopyDialog, confirmCopy } =
  createProjectController

// Expose openModal for external usage (e.g., from Dashboard button)
defineExpose({
  openModal
})
</script>

<template>
  <div>
    <!-- Main Create Project Modal (UI-011) -->
    <CreateProjectModal
      v-model="showModal"
      :options="createOptions"
      @create-blank="handleCreateBlank"
      @create-copy="handleCreateCopy"
      @cancel="closeModal"
    />

    <!-- Project Selection Dialog (for Copy mode) -->
    <ProjectSelectionDialog
      v-model="showCopyDialog"
      @confirm="confirmCopy"
      @cancel="closeCopyDialog"
    />
  </div>
</template>
