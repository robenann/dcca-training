import type { CustomItem, Status } from '../types'
import StatusPicker from './StatusPicker'

type Props = {
  item: CustomItem
  status: Status
  onStatusChange: (status: Status) => void
  onRemove: () => void
}

export default function CustomItemCard({ item, status, onStatusChange, onRemove }: Props) {
  const isDone = status === 'approved'
  return (
    <div
      className={`rounded-xl border border-dashed bg-white p-4 transition ${
        isDone ? 'border-brand-300 bg-brand-50/40' : 'border-slate-300'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-1 items-start gap-3">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
              isDone ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 text-transparent'
            }`}
          >
            ✓
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-900">{item.title}</span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                Custom
              </span>
            </div>
            {item.agency && <div className="mt-0.5 text-sm text-slate-500">{item.agency}</div>}
            {item.notes && <div className="mt-1 text-sm text-slate-600">{item.notes}</div>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusPicker status={status} onChange={onStatusChange} />
          <button
            onClick={onRemove}
            title="Remove"
            className="rounded-full px-2 py-1 text-xs text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
