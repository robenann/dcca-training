import { STATUS_LABEL, STATUS_ORDER, type Status } from '../types'

const STATUS_STYLES: Record<Status, string> = {
  not_started: 'bg-slate-100 text-slate-600 border-slate-300',
  in_progress: 'bg-amber-50 text-amber-700 border-amber-300',
  submitted: 'bg-sky-50 text-sky-700 border-sky-300',
  approved: 'bg-brand-50 text-brand-700 border-brand-400',
}

type Props = {
  status: Status
  onChange: (status: Status) => void
}

export default function StatusPicker({ status, onChange }: Props) {
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as Status)}
      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand-500 ${STATUS_STYLES[status]}`}
    >
      {STATUS_ORDER.map((s) => (
        <option key={s} value={s}>
          {STATUS_LABEL[s]}
        </option>
      ))}
    </select>
  )
}
