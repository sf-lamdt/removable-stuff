/**
 * CALENDAR MOCK REPOSITORY (P-08-04)
 *
 * Mock repository simulating calendar data persistence.
 * Used during development when real APIs are not available.
 */

import type { CalendarTask, CalendarDateEntry } from '../entities/entities'
import {
  MOCK_CALENDAR_TASKS,
  MOCK_CALENDAR_ENTRIES
} from './calendar.mock'

export interface CalendarRepository {
  fetchTasks: (projectId: string) => Promise<CalendarTask[]>
  saveTask: (projectId: string, task: CalendarTask) => Promise<CalendarTask>
  removeTask: (projectId: string, taskId: string) => Promise<void>
  saveDateEntry: (
    projectId: string,
    taskId: string,
    entry: CalendarDateEntry
  ) => Promise<void>
  removeDateEntry: (
    projectId: string,
    taskId: string,
    date: string
  ) => Promise<void>
}

// Simulated network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const createCalendarMockRepository = (): CalendarRepository => {
  // In-memory store
  let tasks = [...MOCK_CALENDAR_TASKS]
  let entries = [...MOCK_CALENDAR_ENTRIES]

  const fetchTasks = async (_projectId: string): Promise<CalendarTask[]> => {
    await delay(400)
    return [...tasks]
  }

  const saveTask = async (
    _projectId: string,
    task: CalendarTask
  ): Promise<CalendarTask> => {
    await delay(300)
    const index = tasks.findIndex((t) => t.id === task.id)
    if (index >= 0) {
      tasks[index] = task
    } else {
      tasks.push(task)
    }
    return { ...task }
  }

  const removeTask = async (
    _projectId: string,
    taskId: string
  ): Promise<void> => {
    await delay(300)
    tasks = tasks.filter((t) => t.id !== taskId)
  }

  const saveDateEntry = async (
    _projectId: string,
    taskId: string,
    entry: CalendarDateEntry
  ): Promise<void> => {
    await delay(200)
    const task = tasks.find((t) => t.id === taskId)
    if (task) {
      task.dateOverrides[entry.date] = entry.count
    }
    // Update entries list
    const entryIndex = entries.findIndex((e) => e.date === entry.date)
    if (entryIndex >= 0) {
      entries[entryIndex] = entry
    } else {
      entries.push(entry)
    }
  }

  const removeDateEntry = async (
    _projectId: string,
    taskId: string,
    date: string
  ): Promise<void> => {
    await delay(200)
    const task = tasks.find((t) => t.id === taskId)
    if (task) {
      delete task.dateOverrides[date]
    }
    entries = entries.filter((e) => !(e.date === date))
  }

  return {
    fetchTasks,
    saveTask,
    removeTask,
    saveDateEntry,
    removeDateEntry
  }
}

export default createCalendarMockRepository
