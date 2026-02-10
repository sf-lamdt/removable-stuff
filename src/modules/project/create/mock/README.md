# ProjectSelectionDialog Mock Data Integration

## 📚 Tổng quan

Hệ thống mock data hoàn chỉnh để test và phát triển component `ProjectSelectionDialog`, bao gồm:

- ✅ Mock data cho project thông thường
- ✅ Mock data cho construction draft
- ✅ Service layer với filtering và search
- ✅ Demo component với best practices

---

## 📁 Cấu trúc File

### 1. Mock Data Files

#### `projects-mock-data.ts`

Mock data cho projects thông thường (15 projects với các trạng thái khác nhau)

#### `construction-draft-data.ts`

Mock data chi tiết cho 8 construction projects ở trạng thái draft (一時保存)

#### `index.ts` (Mock Service)

Service layer thống nhất để quản lý và truy vấn mock data

---

## 🚀 Sử dụng Mock Data Service

### Import Service

```typescript
import { mockProjectService } from '@/modules/project/create/mock'
```

### Các phương thức chính

#### 1. Lấy tất cả projects

```typescript
const allProjects = mockProjectService.getAllProjects()
// Returns: ProjectForCopy[] (23 projects)
```

#### 2. Lọc theo trạng thái

```typescript
const draftProjects = mockProjectService.getDraftProjects()
// Returns: ProjectForCopy[] (chỉ projects ở trạng thái '一時保存')

const approvedProjects = mockProjectService.getProjectsByStatus('承認済')
// Returns: ProjectForCopy[]
```

#### 3. Tìm kiếm

```typescript
const results = mockProjectService.searchProjects('東京')
// Tìm trong: code, name, customer, manager
```

#### 4. Lọc nâng cao

```typescript
const filtered = mockProjectService.filterProjects({
  status: '一時保存',
  customer: '東京',
  manager: '田中'
})
```

#### 5. Lấy thông tin chi tiết construction

```typescript
const detail = mockProjectService.getConstructionDetail('P2024-D001')
// Returns: ConstructionDetail | undefined
```

#### 6. Thống kê

```typescript
const stats = mockProjectService.getStatistics()
// Returns: {
//   total: 23,
//   byStatus: { '一時保存': 13, '申請中': 4, ... },
//   draftCount: 13,
//   customers: 18,
//   managers: 18
// }
```

#### 7. Async methods (mô phỏng API call)

```typescript
// Mô phỏng loading data
const projects = await mockProjectService.loadProjectsAsync(500)

// Mô phỏng search với delay
const results = await mockProjectService.searchProjectsAsync('横浜', 300)
```

---

## 🎯 Demo Component

### File: `ProjectSelectionDialogDemo.vue`

Component demo đầy đủ showcase các tính năng:

#### Features

- ✅ Hiển thị statistics (tổng số, draft, approved, completed)
- ✅ Button để mở dialog với tất cả projects
- ✅ Button để load chỉ draft projects
- ✅ Button để xem statistics chi tiết
- ✅ Hiển thị project đã chọn
- ✅ Filter by status
- ✅ Search functionality
- ✅ Async loading simulation

### Cách chạy Demo

```vue
<template>
  <ProjectSelectionDialogDemo />
</template>

<script setup>
import ProjectSelectionDialogDemo from '@/modules/project/create/view/components/ProjectSelectionDialogDemo.vue'
</script>
```

---

## 💡 Best Practices

### 1. Sử dụng trong Component

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ProjectSelectionDialog from './ProjectSelectionDialog.vue'
import { mockProjectService } from '../../mock'
import type { ProjectForCopy } from '../../entities/entities'

const showDialog = ref(false)
const projects = ref<ProjectForCopy[]>([])
const selectedProject = ref<ProjectForCopy | null>(null)
const searchQuery = ref('')
const isLoading = ref(false)

const headers = [
  { title: '工事コード', key: 'code', sortable: true },
  { title: '工事名称', key: 'name', sortable: true },
  { title: '客先', key: 'customer', sortable: true },
  { title: '工事責任者', key: 'manager', sortable: true },
  { title: '工期', key: 'period', sortable: false },
  { title: 'ステータス', key: 'status', sortable: true }
]

onMounted(async () => {
  isLoading.value = true
  // Load only draft projects
  projects.value = mockProjectService.getDraftProjects()
  isLoading.value = false
})

const handleConfirm = () => {
  if (selectedProject.value) {
    // Get detailed info if needed
    const detail = mockProjectService.getConstructionDetail(selectedProject.value.code)
    console.log('Construction detail:', detail)
  }
}
</script>

<template>
  <ProjectSelectionDialog
    v-model="showDialog"
    :projects="projects"
    :headers="headers"
    :selected-project="selectedProject"
    :search-query="searchQuery"
    :is-loading="isLoading"
    @update:search-query="searchQuery = $event"
    @select="selectedProject = $event"
    @confirm="handleConfirm"
    @cancel="showDialog = false"
  />
</template>
```

### 2. Sử dụng trong Controller

```typescript
import { mockProjectService } from '../mock'

export class ProjectCreateController {
  async loadDraftProjects() {
    // Simulate API call
    const projects = await mockProjectService.loadProjectsAsync(500)
    return projects.filter((p) => p.status === '一時保存')
  }

  searchProjects(query: string) {
    return mockProjectService.searchProjects(query)
  }
}
```

---

## 📊 Mock Data Details

### Draft Construction Projects (8 projects)

| Code       | Name                         | Contract Amount | RA Mode   | Workers |
| ---------- | ---------------------------- | --------------- | --------- | ------- |
| P2024-D001 | 渋谷区新築マンション建設     | ¥850M           | FULL_RA   | 45      |
| P2024-D002 | 川崎工業団地倉庫増築         | ¥320M           | SIMPLE_RA | 25      |
| P2024-D003 | 横浜オフィスビル改修         | ¥580M           | FULL_RA   | 38      |
| P2024-D004 | さいたま市体育館耐震補強     | ¥145M           | FULL_RA   | 18      |
| P2024-D005 | 千葉港湾施設メンテナンス     | ¥280M           | FULL_RA   | 22      |
| P2024-D006 | 町田駅前商業施設リニューアル | ¥420M           | SIMPLE_RA | 32      |
| P2024-D007 | 立川病院駐車場拡張           | ¥95M            | SIMPLE_RA | 15      |
| P2024-D008 | 品川区保育園新築             | ¥380M           | FULL_RA   | 28      |

### Regular Projects (15 projects)

Bao gồm các trạng thái:

- 一時保存 (Draft): 5 projects
- 申請中 (Pending): 4 projects
- 承認済 (Approved): 4 projects
- 完了 (Completed): 2 projects

---

## 🔧 Mở rộng

### Thêm mock data mới

```typescript
// Trong projects-mock-data.ts
export const mockProjectsForCopy: ProjectForCopy[] = [
  // ... existing data
  {
    code: 'P2024-NEW',
    name: 'New Project',
    customer: 'New Customer',
    manager: 'Manager Name',
    period: '2024/01/01 - 2024/12/31',
    status: '一時保存'
  }
]
```

### Thêm phương thức mới vào Service

```typescript
// Trong mock/index.ts
export class MockProjectService {
  // ... existing methods

  getProjectsByCustomer(customer: string): ProjectForCopy[] {
    return this.projects.filter(p => p. === customer)
  }
}
```

---

## ✅ Checklist sử dụng

- [ ] Import mock service
- [ ] Load data (sync hoặc async)
- [ ] Setup ProjectSelectionDialog props
- [ ] Handle search/filter
- [ ] Handle selection confirmation
- [ ] Lấy construction detail nếu cần

---

## 🎓 Tips

1. **Sử dụng async methods** để mô phỏng thực tế API loading
2. **Filter draft projects** khi cần test chức năng draft
3. **Check construction detail** để lấy thông tin đầy đủ
4. **Sử dụng statistics** để hiển thị overview
5. **Tham khảo Demo component** để xem best practices

---

## 📞 Hỗ trợ

Mock data này được thiết kế để:

- ✅ Test UI/UX của ProjectSelectionDialog
- ✅ Development không cần backend
- ✅ Demo cho stakeholders
- ✅ Unit testing

Có câu hỏi? Xem file demo hoặc examples trong docs này! 🚀
