import { useMemo, useState } from 'react'
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
  addDays,
} from 'date-fns'
import { getDayLogs } from '../storage'
import { getTasks, getTasksForDate } from '../storage'
import type { Task } from '../types'

function getMonthDays(date: Date): Date[] {
  const start = startOfMonth(date)
  const end = endOfMonth(date)
  const calStart = startOfWeek(start, { weekStartsOn: 1 })
  const calEnd = endOfWeek(end, { weekStartsOn: 1 })
  const days: Date[] = []
  let d = calStart
  while (d <= calEnd) {
    days.push(d)
    d = addDays(d, 1)
  }
  return days
}

function isDayComplete(date: Date, logs: Record<string, { completedTaskIds: string[]; progressPhoto?: string }>, tasks: Task[]): boolean {
  const dateStr = format(date, 'yyyy-MM-dd')
  const log = logs[dateStr]
  if (!log) return false
  const dayTasks = getTasksForDate(date, tasks)
  const hasPhotoTask = dayTasks.some((t) => t.label.toLowerCase().includes('progress photo'))
  const requiredIds = dayTasks.map((t) => t.id)
  const completed = log.completedTaskIds.filter((id) => requiredIds.includes(id))
  if (hasPhotoTask && !log.progressPhoto) return false
  return requiredIds.length > 0 && completed.length === requiredIds.length
}

function hasAnyLog(date: Date, logs: Record<string, { completedTaskIds: string[]; progressPhoto?: string }>): boolean {
  const log = logs[format(date, 'yyyy-MM-dd')]
  return !!(log && (log.completedTaskIds.length > 0 || log.progressPhoto))
}

export default function Calendar() {
  const [viewDate, setViewDate] = useState(new Date())
  const logs = useMemo(() => getDayLogs(), [])
  const tasks = useMemo(() => getTasks(), [])

  const days = useMemo(() => getMonthDays(viewDate), [viewDate])
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-maroon-800">Calendar</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewDate((d) => subMonths(d, 1))}
            className="p-2 rounded-lg text-maroon-700 hover:bg-maroon-100"
            aria-label="Previous month"
          >
            ←
          </button>
          <span className="text-maroon-800 font-medium min-w-[140px] text-center">
            {format(viewDate, 'MMMM yyyy')}
          </span>
          <button
            type="button"
            onClick={() => setViewDate((d) => addMonths(d, 1))}
            className="p-2 rounded-lg text-maroon-700 hover:bg-maroon-100"
            aria-label="Next month"
          >
            →
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-maroon-200/60 bg-white/80 shadow-sm overflow-hidden">
        <div className="grid grid-cols-7 text-center text-xs font-medium text-maroon-600 border-b border-maroon-200/60">
          {weekDays.map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((day) => {
            const inMonth = isSameMonth(day, viewDate)
            const today = isToday(day)
            const complete = isDayComplete(day, logs, tasks)
            const anyLog = hasAnyLog(day, logs)
            return (
              <div
                key={day.toISOString()}
                className={`min-h-12 flex flex-col items-center justify-center p-1 border-b border-r border-maroon-100 last:border-r-0 ${
                  inMonth ? 'text-maroon-900' : 'text-maroon-400'
                }`}
              >
                <span
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
                    today ? 'bg-maroon-700 text-white font-semibold' : ''
                  }`}
                >
                  {format(day, 'd')}
                </span>
                {anyLog && (
                  <span
                    className={`mt-0.5 text-lg ${complete ? 'text-sage-600' : 'text-maroon-400'}`}
                    title={complete ? 'All tasks done' : 'Some progress'}
                  >
                    {complete ? '✓' : '◦'}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-sm text-maroon-600">
        ✓ = all tasks done for that day. ◦ = some progress.
      </p>
    </div>
  )
}
