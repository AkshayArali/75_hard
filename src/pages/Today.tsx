import { useMemo, useState } from 'react'
import { format } from 'date-fns'
import TaskItem from '../components/TaskItem'
import ProgressPhoto from '../components/ProgressPhoto'
import AddTaskModal from '../components/AddTaskModal'
import type { Task } from '../types'
import {
  getTasks,
  saveTasks,
  getTasksForDate,
  getDayLog,
  saveDayLog,
  getSettings,
  saveSettings,
  getChallengeDay,
} from '../storage'

const today = new Date()
const todayStr = format(today, 'yyyy-MM-dd')

export default function Today() {
  const [tasks, setTasks] = useState<Task[]>(() => getTasks())
  const [log, setLog] = useState(() => getDayLog(todayStr) ?? { date: todayStr, completedTaskIds: [] })
  const [showAddModal, setShowAddModal] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const settings = getSettings()
  const challengeDay = getChallengeDay(settings.challengeStartDate)
  const tasksForToday = useMemo(() => getTasksForDate(today, tasks), [tasks])

  const toggleTask = (taskId: string) => {
    const next = log.completedTaskIds.includes(taskId)
      ? log.completedTaskIds.filter((id) => id !== taskId)
      : [...log.completedTaskIds, taskId]
    const newLog = { ...log, completedTaskIds: next }
    setLog(newLog)
    saveDayLog(newLog)
  }

  const setProgressPhoto = (dataUrl: string) => {
    const newLog = { ...log, progressPhoto: dataUrl }
    setLog(newLog)
    saveDayLog(newLog)
  }

  const removeProgressPhoto = () => {
    const { progressPhoto: _, ...rest } = log
    const newLog = { ...rest, progressPhoto: undefined }
    setLog(newLog)
    saveDayLog(newLog)
  }

  const addTask = (task: Task) => {
    const next = [...tasks, task]
    setTasks(next)
    saveTasks(next)
  }

  const isProgressPhotoTask = (t: Task) => t.scope === 'daily' && t.label.toLowerCase().includes('progress photo')

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold text-maroon-800">{format(today, 'EEEE, MMM d')}</h1>
        {challengeDay != null && (
          <span className="text-sm px-2.5 py-1 rounded-full bg-maroon-200/60 text-maroon-800">
            Day {challengeDay} of 75
          </span>
        )}
      </div>

      {challengeDay == null && (
        <button
          type="button"
          onClick={() => setShowSettings(true)}
          className="text-sm text-maroon-600 hover:underline"
        >
          Set challenge start date to track Day 1–75
        </button>
      )}

      <ul className="space-y-2">
        {tasksForToday
          .filter((t) => !isProgressPhotoTask(t))
          .map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                checked={log.completedTaskIds.includes(task.id)}
                onToggle={() => toggleTask(task.id)}
              />
            </li>
          ))}
      </ul>

      {tasksForToday.some(isProgressPhotoTask) && (
        <ProgressPhoto
          value={log.progressPhoto}
          onChange={setProgressPhoto}
          onRemove={removeProgressPhoto}
          dateLabel={todayStr}
        />
      )}

      <button
        type="button"
        onClick={() => setShowAddModal(true)}
        className="w-full py-3 rounded-xl border-2 border-dashed border-maroon-300 text-maroon-700 font-medium hover:bg-maroon-50/50 transition-colors"
      >
        + Add goal for today / week / rest
      </button>

      {showAddModal && (
        <AddTaskModal today={today} onClose={() => setShowAddModal(false)} onAdd={addTask} />
      )}

      {showSettings && (
        <SettingsModal
          initialStartDate={settings.challengeStartDate}
          onClose={() => setShowSettings(false)}
          onSave={(date) => {
            saveSettings({ challengeStartDate: date })
            setShowSettings(false)
          }}
        />
      )}
    </div>
  )
}

function SettingsModal({
  initialStartDate,
  onClose,
  onSave,
}: {
  initialStartDate: string | null
  onClose: () => void
  onSave: (date: string | null) => void
}) {
  const [start, setStart] = useState(initialStartDate ?? format(new Date(), 'yyyy-MM-dd'))
  const [clear, setClear] = useState(false)

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
      <button type="button" className="absolute inset-0 bg-black/40" onClick={onClose} aria-label="Close" />
      <div className="relative bg-sage-100 rounded-t-2xl sm:rounded-2xl w-full max-w-lg overflow-auto shadow-xl border border-maroon-200/50 p-6">
        <h2 className="text-lg font-semibold text-maroon-800 mb-4">Challenge start</h2>
        <p className="text-sm text-maroon-600 mb-4">
          Set the date you started (or will start) to see “Day X of 75”.
        </p>
        <input
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-maroon-200 bg-white text-maroon-900 mb-4"
        />
        <label className="flex items-center gap-2 text-sm text-maroon-700 mb-4">
          <input type="checkbox" checked={clear} onChange={(e) => setClear(e.target.checked)} />
          Clear start date (hide day counter)
        </label>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-maroon-300 text-maroon-700">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(clear ? null : start)}
            className="flex-1 py-2.5 rounded-xl bg-maroon-700 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
