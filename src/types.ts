export type TaskScope = 'daily' | 'today' | 'week' | 'rest'

export interface Task {
  id: string
  label: string
  scope: TaskScope
  /** For week: ISO week key; for rest: challenge day start (date string) */
  scopeMeta?: string
  createdAt: string
}

export interface DayLog {
  date: string // YYYY-MM-DD
  completedTaskIds: string[]
  progressPhoto?: string // base64 data URL, compressed
}

export interface Settings {
  challengeStartDate: string | null // YYYY-MM-DD; null = no 75-day count
}

const STORAGE_KEYS = {
  TASKS: '75hard_tasks',
  DAY_LOGS: '75hard_dayLogs',
  SETTINGS: '75hard_settings',
} as const

export { STORAGE_KEYS }

export const DEFAULT_DAILY_TASKS: Omit<Task, 'id' | 'createdAt'>[] = [
  { label: '2 workouts (45 min each, outdoors)', scope: 'daily' },
  { label: '1 gallon (≈3.8 L) water', scope: 'daily' },
  { label: 'Stick to diet (no alcohol)', scope: 'daily' },
  { label: 'Read 10 pages', scope: 'daily' },
  { label: 'Progress photo', scope: 'daily' },
]
