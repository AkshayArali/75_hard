import type { Task } from '../types'

interface TaskItemProps {
  task: Task
  checked: boolean
  onToggle: () => void
}

export default function TaskItem({ task, checked, onToggle }: TaskItemProps) {
  return (
    <label className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-maroon-200/60 shadow-sm active:bg-sage-50 transition-colors cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="mt-1 w-5 h-5 rounded border-2 border-maroon-400 text-maroon-700 focus:ring-maroon-500 accent-maroon-700"
      />
      <span className={`flex-1 text-maroon-900 ${checked ? 'line-through text-maroon-500' : ''}`}>{task.label}</span>
    </label>
  )
}
