/**
 * CALENDAR USE CASES (P-08-04)
 *
 * Business logic for calendar operations.
 * Generic — works with any repository implementing CalendarRepository.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { CalendarTask, CalendarDateEntry } from '../entities/entities'
import type { CalendarRepository } from '../repository/repository.interface'

// ==================== Fetch Tasks ====================

export interface FetchTasksInput {
  projectId: string
}

const createFetchTasksUseCase = (
  repository: CalendarRepository
): UseCase<FetchTasksInput, CalendarTask[]> => {
  const execute = async (input: FetchTasksInput): Promise<CalendarTask[]> => {
    return repository.fetchTasks(input.projectId)
  }
  return { execute }
}

// ==================== Save Task ====================

export interface SaveTaskInput {
  projectId: string
  task: CalendarTask
}

const createSaveTaskUseCase = (
  repository: CalendarRepository
): UseCase<SaveTaskInput, CalendarTask> => {
  const execute = async (input: SaveTaskInput): Promise<CalendarTask> => {
    return repository.saveTask(input.projectId, input.task)
  }
  return { execute }
}

// ==================== Remove Task ====================

export interface RemoveTaskInput {
  projectId: string
  taskId: string
}

const createRemoveTaskUseCase = (
  repository: CalendarRepository
): UseCase<RemoveTaskInput, void> => {
  const execute = async (input: RemoveTaskInput): Promise<void> => {
    return repository.removeTask(input.projectId, input.taskId)
  }
  return { execute }
}

// ==================== Save Date Entry ====================

export interface SaveDateEntryInput {
  projectId: string
  taskId: string
  date: string
  count: number
}

const createSaveDateEntryUseCase = (
  repository: CalendarRepository
): UseCase<SaveDateEntryInput, void> => {
  const execute = async (input: SaveDateEntryInput): Promise<void> => {
    const entry: CalendarDateEntry = { date: input.date, count: input.count }
    return repository.saveDateEntry(input.projectId, input.taskId, entry)
  }
  return { execute }
}

// ==================== Remove Date Entry ====================

export interface RemoveDateEntryInput {
  projectId: string
  taskId: string
  date: string
}

const createRemoveDateEntryUseCase = (
  repository: CalendarRepository
): UseCase<RemoveDateEntryInput, void> => {
  const execute = async (input: RemoveDateEntryInput): Promise<void> => {
    return repository.removeDateEntry(input.projectId, input.taskId, input.date)
  }
  return { execute }
}

export {
  createFetchTasksUseCase,
  createSaveTaskUseCase,
  createRemoveTaskUseCase,
  createSaveDateEntryUseCase,
  createRemoveDateEntryUseCase
}
