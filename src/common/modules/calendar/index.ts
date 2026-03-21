/**
 * CALENDAR MODULE BARREL (P-08-04)
 *
 * Public exports for the shared calendar/schedule pattern.
 */

// ==================== Entities ====================

export * from './entities/entities'

// ==================== Constants ====================

export * from './consts/calendar.constants'

// ==================== Controller ====================

export { useCalendarController } from './controller/useCalendarController'

// ==================== View ====================

export { default as Calendar } from './view/Calendar.vue'
