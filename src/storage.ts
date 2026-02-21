import { format, startOfWeek } from 'date-fns'
import type { Task, DayLog, Settings } from './types'
import { STORAGE_KEYS, DEFAULT_DAILY_TASKS } from './types'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

function generateId(): string {
  return `t_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function getTasks(): Task[] {
  const stored = readJson<Task[]>(STORAGE_KEYS.TASKS, [])
  if (stored.length > 0) return stored
  const defaults: Task[] = DEFAULT_DAILY_TASKS.map((t) => ({
    ...t,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }))
  writeJson(STORAGE_KEYS.TASKS, defaults)
  return defaults
}

export function saveTasks(tasks: Task[]): void {
  writeJson(STORAGE_KEYS.TASKS, tasks)
}

export function getDayLogs(): Record<string, DayLog> {
  return readJson<Record<string, DayLog>>(STORAGE_KEYS.DAY_LOGS, {})
}

export function getDayLog(date: string): DayLog | undefined {
  return getDayLogs()[date]
}

export function saveDayLog(log: DayLog): void {
  const logs = getDayLogs()
  logs[log.date] = log
  writeJson(STORAGE_KEYS.DAY_LOGS, logs)
}

export function getSettings(): Settings {
  return readJson<Settings>(STORAGE_KEYS.SETTINGS, { challengeStartDate: null })
}

export function saveSettings(settings: Settings): void {
  writeJson(STORAGE_KEYS.SETTINGS, settings)
}

export function getTasksForDate(date: Date, allTasks: Task[]): Task[] {
  const dateStr = format(date, 'yyyy-MM-dd')
  const weekStart = format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd')

  return allTasks.filter((t) => {
    if (t.scope === 'daily') return true
    if (t.scope === 'today') return t.scopeMeta === dateStr
    if (t.scope === 'week') return t.scopeMeta === weekStart && dateStr >= weekStart
    if (t.scope === 'rest' && t.scopeMeta) return dateStr >= t.scopeMeta
    return false
  })
}

export function getChallengeDay(startDate: string | null): number | null {
  if (!startDate) return null
  const start = new Date(startDate)
  const today = new Date()
  start.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  const diff = Math.floor((today.getTime() - start.getTime()) / 86400000)
  if (diff < 0) return null
  if (diff >= 75) return 75
  return diff + 1
}

export { generateId }
