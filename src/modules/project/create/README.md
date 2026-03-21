# UI-011 (REMOVED) - Create New Project - Usage Guide

## Overview

UI-011 (REMOVED in v5.4): Create New Project modal component that allows users to create new project applications either from blank or by copying existing projects.
Now merged into SC-03-01 Project Search & List.

## File Structure

```
src/modules/project/create/
├── entities/
│   └── entities.ts              # TypeScript interfaces
├── consts/
│   └── create-project.constants.ts  # Constants and mock data
├── controller/
│   └── controller.ts            # Pinia store controller
├── view/
│   ├── CreateProjectView.vue    # Main orchestrator component
│   └── components/
│       ├── CreateProjectModal.vue        # Main modal with 2 options
│       └── ProjectSelectionDialog.vue    # Copy project selection dialog
└── index.ts                     # Module exports
```

## Features

### 1. Create from Blank (新規入力)

- Click "新規入力" button
- Navigate to SC-03-02 (Step 1) with `mode=blank`
- Start creating project from scratch

### 2. Copy from Existing (複製)

- Click "複製" button
- Opens project selection dialog
- Search and filter copyable projects
- Select a project
- Navigate to SC-03-02 (Step 1) with `mode=copy` and `projectCode`

## Usage in Dashboard

### Option 1: Using CreateProjectView Component

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CreateProjectView } from '@/modules/project/create'

const createProjectRef = ref()

const handleCreateClick = () => {
  createProjectRef.value?.openModal()
}
</script>

<template>
  <div>
    <v-btn @click="handleCreateClick">新規工事作成</v-btn>
    <CreateProjectView ref="createProjectRef" />
  </div>
</template>
```

### Option 2: Using Controller Directly

```vue
<script setup lang="ts">
import { useCreateProjectController } from '@/modules/project/create'

const createProjectController = useCreateProjectController()

const handleCreateClick = () => {
  createProjectController.openModal()
}
</script>

<template>
  <div>
    <v-btn @click="handleCreateClick">新規工事作成</v-btn>
  </div>
</template>
```

## Component API

### CreateProjectView

**Methods** (via ref):

- `openModal()` - Opens the create project modal

### CreateProjectModal

**Props**:

- `modelValue: boolean` - Dialog open/close state
- `options: CreateProjectOption[]` - Array of create options

**Events**:

- `@update:modelValue` - When dialog state changes
- `@create-blank` - When blank option is clicked
- `@create-copy` - When copy option is clicked
- `@cancel` - When cancel button is clicked

### ProjectSelectionDialog

**Props**:

- `modelValue: boolean` - Dialog open/close state
- `projects: ProjectForCopy[]` - List of copyable projects
- `headers: any[]` - Table headers
- `selectedProject: ProjectForCopy | null` - Currently selected project
- `searchQuery: string` - Search query
- `isLoading: boolean` - Loading state

**Events**:

- `@update:modelValue` - When dialog state changes
- `@update:searchQuery` - When search query changes
- `@select` - When a project row is clicked
- `@confirm` - When confirm button is clicked
- `@cancel` - When cancel button is clicked

## Transitions

```
SC-02-01 (Dashboard)
    |
    | Click "新規工事作成" button
    ↓
UI-011 (Create Project Modal - REMOVED)
    |
    ├─→ Click "新規入力" → SC-03-02 (Step 1, mode=blank)
    |
    └─→ Click "複製"
        |
        ↓
    Project Selection Dialog
        |
        | Select project & Confirm
        ↓
    SC-03-02 (Step 1, mode=copy, projectCode=XXX)
```

## Controller State

### State Variables

- `showModal: boolean` - Main modal visibility
- `showCopyDialog: boolean` - Copy dialog visibility
- `selectedCopyProject: ProjectForCopy | null` - Selected project for copying
- `copyableProjects: ProjectForCopy[]` - List of projects available for copying
- `searchQuery: string` - Search query for project filtering
- `isLoading: boolean` - Loading state

### Actions

- `openModal()` - Open main modal
- `closeModal()` - Close main modal and reset state
- `handleCreateBlank()` - Handle blank creation
- `handleCreateCopy()` - Handle copy creation flow
- `openCopyDialog()` - Open copy selection dialog
- `closeCopyDialog()` - Close copy dialog and reset state
- `selectProjectToCopy(project)` - Select a project for copying
- `confirmCopy()` - Confirm and navigate with selected project

## Styling

Both modals use Vuetify 3 components with custom hover effects and animations:

### CreateProjectModal

- Animated option cards with hover lift effect
- Color-coded options (primary/secondary)
- Material Design icons
- Responsive grid layout

### ProjectSelectionDialog

- Full-width data table with fixed header
- Row selection highlighting
- Search with real-time filtering
- Status color chips

## TODO / Future Enhancements

- [ ] Add API integration (replace mock data)
- [ ] Add project repository dependency injection
- [ ] Add error handling UI
- [ ] Add loading states during navigation
- [ ] Add validation before copying
- [ ] Add recent projects quick select
- [ ] Add favorites/templates feature
- [ ] Add project statistics in selection dialog

## Related Components

- **SC-02-01**: Dashboard (contains create button)
- **SC-03-02**: Step 1 - Project Basic Info (destination after selection)
- **SC-03-01**: Project List (provides copyable projects data)
