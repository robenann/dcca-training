import { useState } from 'react'
import type { Phase } from '../types'

type Props = {
  phases: Phase[]
  defaultPhaseId: string
  onAdd: (title: string, agency: string, notes: string, phaseId: string) => void
}

export default function AddCustomItemForm({ phases, defaultPhaseId, onAdd }: Props) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [agency, setAgency] = useState('')
  const [notes, setNotes] = useState('')
  const [phaseId, setPhaseId] = useState(defaultPhaseId)

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium text-slate-500 hover:border-brand-400 hover:text-brand-600"
      >
        + Add a local requirement
      </button>
    )
  }

  const submit = () => {
    if (!title.trim()) return
    onAdd(title.trim(), agency.trim(), notes.trim(), phaseId)
    setTitle('')
    setAgency('')
    setNotes('')
    setOpen(false)
  }

  return (
    <div className="rounded-xl border border-slate-300 bg-white p-4">
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Requirement name (e.g. County sign-off letter)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 sm:col-span-2"
        />
        <input
          value={agency}
          onChange={(e) => setAgency(e.target.value)}
          placeholder="Agency / contact (optional)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <select
          value={phaseId}
          onChange={(e) => setPhaseId(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          {phases.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes (optional)"
          rows={2}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 sm:col-span-2"
        />
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button
          onClick={() => setOpen(false)}
          className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          disabled={!title.trim()}
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Add
        </button>
      </div>
    </div>
  )
}
