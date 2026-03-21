/**
 * CALENDAR REPOSITORY INTERFACE (P-08-04)
 *
 * Repository contract for calendar data access.
 */

import type { CalendarTask, CalendarDateEntry } from '../entities/entities'

export interface CalendarRepository {
  /** Fetch all tasks for a project */
  fetchTasks: (projectId: string) => Promise<CalendarTask[]>
  /** Save a task (create or update) */
  saveTask: (projectId: string, task: CalendarTask) => Promise<CalendarTask>
  /** Remove a task */
  removeTask: (projectId: string, taskId: string) => Promise<void>
  /** Save personnel count for a specific date */
  saveDateEntry: (
    projectId: string,
    taskId: string,
    entry: CalendarDateEntry
  ) => Promise<void>
  /** Remove personnel count for a specific date */
  removeDateEntry: (
    projectId: string,
    taskId: string,
    date: string
  ) => Promise<void>
}
