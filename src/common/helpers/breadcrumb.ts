import type { RouteLocationNormalizedLoaded, RouteRecordNormalized } from 'vue-router'

type BreadcrumbItem = {
  title: string
  disabled?: boolean
  to?: unknown
}

const getRecordTitle = (record: RouteRecordNormalized): string => {
  const meta: any = record.meta || {}

  if (meta.breadcrumb) {
    return String(meta.breadcrumb)
  }

  if (meta.title) {
    return String(meta.title)
  }

  if (record.name) {
    return String(record.name)
  }

  return record.path || ''
}

export const buildBreadcrumbItems = (route: RouteLocationNormalizedLoaded): BreadcrumbItem[] => {
  const matchedRecords = route.matched || []

  const items: BreadcrumbItem[] = matchedRecords
    .filter((record) => !(record.meta && (record.meta as any).hideInBreadcrumb))
    .map((record) => {
      const title = getRecordTitle(record)

      const hasName = !!record.name

      return {
        title,
        to: hasName ? { name: record.name as any } : undefined
      }
    })

  if (!items.length) {
    return items
  }

  items[items.length - 1]!.disabled = true

  return items
}
