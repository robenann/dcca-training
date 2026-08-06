import { useMemo } from 'react'
import type { ProjectState, Status } from '../types'
import { TRACKS } from '../data/tracks'
import { computeProgress, getVisibleItems } from '../lib/projectLogic'
import ProgressBar from './ProgressBar'
import PhaseSection from './PhaseSection'
import AddCustomItemForm from './AddCustomItemForm'

type Props = {
  state: ProjectState
  onStatusChange: (itemId: string, status: Status) => void
  onNoteChange: (itemId: string, note: string) => void
  onAddCustom: (title: string, agency: string, notes: string, phaseId: string) => void
  onRemoveCustom: (itemId: string) => void
  onRestart: () => void
}

export default function Dashboard({
  state,
  onStatusChange,
  onNoteChange,
  onAddCustom,
  onRemoveCustom,
  onRestart,
}: Props) {
  const track = TRACKS[state.track!]
  const subtype = track.subtypes.find((s) => s.id === state.subtypeId)
  const visibleItems = useMemo(() => getVisibleItems(track, state.subtypeId), [track, state.subtypeId])
  const progress = computeProgress(track, state)

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-brand-600">
              {track.label} {subtype ? `· ${subtype.label}` : ''}
            </div>
            <h1 className="mt-1 text-xl font-bold text-slate-900">
              {state.businessName || 'Your permit checklist'}
            </h1>
          </div>
          <button
            onClick={onRestart}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50"
          >
            Start over
          </button>
        </div>
        <div className="mt-4">
          <ProgressBar pct={progress.pct} label={`Overall progress · ${progress.done}/${progress.total} complete`} />
        </div>
      </header>

      {track.phases.map((phase) => (
        <PhaseSection
          key={phase.id}
          track={track}
          phase={phase}
          items={visibleItems.filter((i) => i.phaseId === phase.id)}
          customItems={state.customItems.filter((c) => c.phaseId === phase.id)}
          state={state}
          onStatusChange={onStatusChange}
          onNoteChange={onNoteChange}
          onRemoveCustom={onRemoveCustom}
        />
      ))}

      <div className="mb-10">
        <AddCustomItemForm
          phases={track.phases}
          defaultPhaseId={track.phases[0].id}
          onAdd={onAddCustom}
        />
      </div>

      <p className="mb-8 text-center text-xs text-slate-400">
        This checklist reflects common requirements — always confirm the exact permits, order,
        and fees with your local building and health departments before relying on it.
      </p>
    </div>
  )
}
