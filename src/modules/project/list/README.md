# Project List Module

This module follows clean architecture pattern similar to the Dashboard module.

## Architecture

```
list/
├── controller/
│   └── controller.ts      # Pinia store - state management & business logic
├── entities/
│   └── entities.ts        # Type definitions & interfaces
├── consts/
│   └── project-list.constants.ts  # Constants, mock data, configurations
├── view/
│   ├── ProjectListView.vue        # Smart component - connects to controller
│   └── components/
│       └── ProjectListContent.vue # Presentational component - UI only
└── index.ts               # Public exports
```

## Responsibilities

### Controller (`controller.ts`)

- State management using Pinia
- Business logic (filtering, pagination)
- Navigation handlers
- API integration (future)

### Entities (`entities.ts`)

- TypeScript interfaces
- Type definitions
- Data models

### Constants (`project-list.constants.ts`)

- Static configuration
- Mock data (to be replaced with API)
- Dropdown options
- Table headers

### View Components

- **ProjectListView.vue**: Smart component that connects to controller via `storeToRefs`
- **ProjectListContent.vue**: Presentational component that receives all data via props and emits events

## Usage

```typescript
import { useProjectListController } from '@/modules/project/list'

const controller = useProjectListController()
const { searchFilters, filteredProjects } = storeToRefs(controller)
```

## Future Enhancements

- Add `repository/` for API data access
- Add `usecases/` for complex business logic
- Add `network/` for API client integration
- Replace mock data with real API calls
