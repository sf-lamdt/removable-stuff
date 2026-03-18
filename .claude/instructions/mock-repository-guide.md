# Mock Repository Guide

Hướng dẫn sử dụng mock repository trong dự án. File này mô tả kiến trúc mock hiện tại — **KHÔNG sửa file `mock-api-rules.md`** (file đó là rules khác).

---

## Cơ chế hoạt động

Mock được bật/tắt bằng env flag `VITE_USE_MOCK` trong `.env`. Chỉ tác động ở tầng repository — controller, usecase, view không biết và không cần biết mock.

```
VITE_USE_MOCK=true  → repository.ts export mock-repository  → trả mock-data
VITE_USE_MOCK=false → repository.ts export real repository   → gọi API thật qua BaseHttpClient
```

---

## File structure mỗi API

```
src/api/{module}/{feature}/
  ├── types.ts              # DTO interfaces (dùng chung cho cả real & mock)
  ├── repository.ts         # Real implementation + conditional export ở dòng cuối
  ├── mock-repository.ts    # Mock implementation, return mock-data với delay
  └── mock-data.ts          # Static data khớp 100% với DTO trong types.ts
```

Utility chung: `src/common/utils/mock.ts` → `isMockEnabled()`, `mockDelay()`

---

## Khi tạo API mới cần mock

### Bước 1: Tạo `types.ts` như bình thường

### Bước 2: Tạo `repository.ts` — viết real code đầy đủ, sau đó thêm conditional export

```typescript
import { isMockEnabled } from '@/common/utils/mock'
import createMockXxxRepository from './mock-repository'

// ... real implementation giữ nguyên 100% ...

export default isMockEnabled() ? createMockXxxRepository : createXxxRepository
```

### Bước 3: Tạo `mock-data.ts`

```typescript
import type { XxxResponseDTO } from './types'

export const mockXxxResponse: XxxResponseDTO = {
  // data khớp interface, dùng data tiếng Nhật thực tế
}
```

### Bước 4: Tạo `mock-repository.ts`

```typescript
import { mockDelay } from '@/common/utils/mock'
import type { XxxRepository } from './repository'
import { mockXxxResponse } from './mock-data'

const createMockXxxRepository = (): XxxRepository => ({
  doThing: async () => {
    await mockDelay()
    return mockXxxResponse
  },
})

export default createMockXxxRepository
```

---

## Quy tắc bắt buộc

1. **KHÔNG sửa code thật bên trong factory function** — chỉ thêm 2 dòng import + đổi dòng export cuối
2. **mock-repository PHẢI implement TẤT CẢ methods** từ repository interface — thiếu method = runtime error
3. **mock-data PHẢI có type annotation** (`: XxxResponseDTO`) và khớp 100% với interface trong types.ts
4. **Mọi method trong mock-repository PHẢI gọi `await mockDelay()`** trước khi return
5. **KHÔNG import mock-data vào controller/usecase/view** — mock chỉ sống trong `src/api/`

---

## Bật/tắt mock

```bash
# Bật mock (không cần backend)
VITE_USE_MOCK=true

# Tắt mock (gọi API thật)
VITE_USE_MOCK=false
```

Sau khi đổi `.env`, restart dev server (`npm run dev`).

---

## Xóa mock khi backend sẵn sàng

### Tắt toàn bộ (nhanh nhất)
Đổi `VITE_USE_MOCK=false` trong `.env`. Xong. Mock files vẫn còn nhưng không chạy.

### Xóa mock cho 1 API cụ thể
1. Trong `repository.ts`: xóa 2 dòng import mock, đổi export về `export default createXxxRepository`
2. Xóa `mock-repository.ts`
3. Tùy chọn: xóa `mock-data.ts` (có thể giữ lại cho test)

**Đảm bảo:** Code thật bên trong factory function KHÔNG BAO GIỜ bị sửa khi thêm/xóa mock. Luôn an toàn.

---

## Kiểm tra sau khi tạo mock

- [ ] `vue-tsc --noEmit` không có lỗi type (mock-data khớp interface)
- [ ] mock-repository implement đủ tất cả methods từ repository interface
- [ ] Dòng cuối repository.ts là `export default isMockEnabled() ? createMockXxx : createXxx`
- [ ] List endpoints trả 8+ items, cover đủ các status enum
