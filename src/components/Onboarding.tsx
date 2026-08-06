import { useState } from 'react'
import type { TrackId } from '../types'
import { TRACKS } from '../data/tracks'

type Props = {
  onStart: (track: TrackId, subtypeId: string, businessName: string) => void
}

export default function Onboarding({ onStart }: Props) {
  const [track, setTrack] = useState<TrackId | null>(null)
  const [subtypeId, setSubtypeId] = useState<string | null>(null)
  const [businessName, setBusinessName] = useState('')

  const selectedTrack = track ? TRACKS[track] : null

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-xl font-bold text-white">
          P
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">PermitPath</h1>
        <p className="mt-2 text-slate-600">
          A step-by-step guide to the permits and inspections small builders and restaurants
          typically need — track your progress as you go.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Step 1 — What are you working on?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.values(TRACKS)).map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTrack(t.id)
                setSubtypeId(null)
              }}
              className={`rounded-xl border p-4 text-left transition ${
                track === t.id
                  ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-500'
                  : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'
              }`}
            >
              <div className="font-semibold text-slate-900">{t.label}</div>
              <div className="mt-1 text-sm text-slate-600">{t.tagline}</div>
            </button>
          ))}
        </div>

        {selectedTrack && (
          <div className="mt-6">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Step 2 — Which best describes your project?
            </h2>
            <div className="grid gap-2 sm:grid-cols-3">
              {selectedTrack.subtypes.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSubtypeId(s.id)}
                  className={`rounded-xl border p-3 text-left text-sm transition ${
                    subtypeId === s.id
                      ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-500'
                      : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-medium text-slate-900">{s.label}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{s.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedTrack && subtypeId && (
          <div className="mt-6">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Step 3 — Name your project (optional)
            </h2>
            <input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Maple Street Diner"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Requirements vary by city, county, and state. Use this as a planning checklist, then
            confirm the exact list with your local building & health departments.
          </p>
        </div>
        <button
          disabled={!track || !subtypeId}
          onClick={() => track && subtypeId && onStart(track, subtypeId, businessName.trim())}
          className="mt-4 w-full rounded-lg bg-brand-600 px-4 py-2.5 font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Build my checklist
        </button>
      </div>
    </div>
  )
}
