import { useState } from 'react'
import type { ChecklistItem, Status } from '../types'
import StatusPicker from './StatusPicker'

const KIND_LABEL: Record<ChecklistItem['kind'], string> = {
  license: 'License',
  permit: 'Permit',
  plan_review: 'Plan review',
  inspection: 'Inspection',
  certificate: 'Certificate',
}

const KIND_STYLES: Record<ChecklistItem['kind'], string> = {
  license: 'bg-purple-50 text-purple-700',
  permit: 'bg-blue-50 text-blue-700',
  plan_review: 'bg-indigo-50 text-indigo-700',
  inspection: 'bg-orange-50 text-orange-700',
  certificate: 'bg-emerald-50 text-emerald-700',
}

type Props = {
  item: ChecklistItem
  status: Status
  note: string
  blocked: boolean
  optional: boolean
  blockedByTitles: string[]
  onStatusChange: (status: Status) => void
  onNoteChange: (note: string) => void
}

export default function ChecklistItemCard({
  item,
  status,
  note,
  blocked,
  optional,
  blockedByTitles,
  onStatusChange,
  onNoteChange,
}: Props) {
  const [open, setOpen] = useState(false)
  const isDone = status === 'approved'

  return (
    <div
      className={`rounded-xl border bg-white p-4 transition ${
        isDone ? 'border-brand-200 bg-brand-50/40' : 'border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-1 items-start gap-3 text-left"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
              isDone ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 text-transparent'
            }`}
          >
            ✓
          </span>
          <span>
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-900">{item.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${KIND_STYLES[item.kind]}`}>
                {KIND_LABEL[item.kind]}
              </span>
              {optional && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                  Optional for your project
                </span>
              )}
            </span>
            <span className="mt-0.5 block text-sm text-slate-500">{item.agency}</span>
          </span>
        </button>
        <StatusPicker status={status} onChange={onStatusChange} />
      </div>

      {blocked && status !== 'approved' && (
        <div className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs text-amber-700">
          Usually comes after: {blockedByTitles.join(', ')}
        </div>
      )}

      {open && (
        <div className="mt-3 space-y-3 border-t border-slate-100 pt-3">
          <p className="text-sm text-slate-600">{item.description}</p>
          {item.documents.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Typical documents
              </div>
              <ul className="mt-1 list-inside list-disc text-sm text-slate-600">
                {item.documents.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
          {item.tips && (
            <div className="rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-800">💡 {item.tips}</div>
          )}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              My notes
            </label>
            <textarea
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              placeholder="Contact info, submission dates, confirmation numbers…"
              rows={2}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
        </div>
      )}
    </div>
  )
}
