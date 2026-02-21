import { useState } from 'react'
import { format, startOfWeek } from 'date-fns'
import type { Task, TaskScope } from '../types'
import { generateId } from '../storage'

interface AddTaskModalProps {
  onClose: () => void
  onAdd: (task: Task) => void
  today: Date
}

const SCOPES: { value: TaskScope; label: string }[] = [
  { value: 'today', label: 'Just today' },
  { value: 'week', label: 'This week' },
  { value: 'rest', label: 'Rest of challenge' },
]

export default function AddTaskModal({ onClose, onAdd, today }: AddTaskModalProps) {
  const [label, setLabel] = useState('')
  const [scope, setScope] = useState<TaskScope>('today')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = label.trim()
    if (!trimmed) return
    const dateStr = format(today, 'yyyy-MM-dd')
    const weekStart = format(startOfWeek(today, { weekStartsOn: 1 }), 'yyyy-MM-dd')
    const task: Task = {
      id: generateId(),
      label: trimmed,
      scope,
      scopeMeta: scope === 'today' ? dateStr : scope === 'week' ? weekStart : dateStr,
      createdAt: new Date().toISOString(),
    }
    onAdd(task)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
      <button type="button" className="absolute inset-0 bg-black/40" onClick={onClose} aria-label="Close" />
      <div className="relative bg-sage-100 rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-auto shadow-xl border border-maroon-200/50 p-6">
        <h2 className="text-lg font-semibold text-maroon-800 mb-4">Add goal</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="task-label" className="block text-sm font-medium text-maroon-700 mb-1">
              What do you want to do?
            </label>
            <input
              id="task-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Meditate 10 min"
              className="w-full px-4 py-2.5 rounded-xl border border-maroon-200 bg-white text-maroon-900 placeholder-maroon-400 focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
              autoFocus
            />
          </div>
          <div>
            <span className="block text-sm font-medium text-maroon-700 mb-2">When?</span>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((s) => (
                <label key={s.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="scope"
                    value={s.value}
                    checked={scope === s.value}
                    onChange={() => setScope(s.value)}
                    className="text-maroon-700 focus:ring-maroon-500"
                  />
                  <span className="text-maroon-800">{s.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-maroon-300 text-maroon-700 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!label.trim()}
              className="flex-1 py-2.5 rounded-xl bg-maroon-700 text-white font-medium disabled:opacity-50"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
