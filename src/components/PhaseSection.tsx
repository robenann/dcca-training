import type { ChecklistItem, CustomItem, Phase, ProjectState, Status, Track } from '../types'
import { getItemStatus, isItemBlocked, isOptionalForSubtype } from '../lib/projectLogic'
import ChecklistItemCard from './ChecklistItemCard'
import CustomItemCard from './CustomItemCard'
import ProgressBar from './ProgressBar'

type Props = {
  track: Track
  phase: Phase
  items: ChecklistItem[]
  customItems: CustomItem[]
  state: ProjectState
  onStatusChange: (itemId: string, status: Status) => void
  onNoteChange: (itemId: string, note: string) => void
  onRemoveCustom: (itemId: string) => void
}

export default function PhaseSection({
  track,
  phase,
  items,
  customItems,
  state,
  onStatusChange,
  onNoteChange,
  onRemoveCustom,
}: Props) {
  const total = items.length + customItems.length
  const done =
    items.filter((i) => getItemStatus(state, i.id) === 'approved').length +
    customItems.filter((c) => getItemStatus(state, c.id) === 'approved').length

  if (total === 0) return null

  return (
    <section className="mb-8">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{phase.label}</h2>
          <p className="text-sm text-slate-500">{phase.blurb}</p>
        </div>
        <div className="w-40">
          <ProgressBar pct={total === 0 ? 0 : Math.round((done / total) * 100)} size="sm" />
          <div className="mt-1 text-right text-xs text-slate-400">
            {done}/{total} done
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const blocked = isItemBlocked(track, state, item)
          const blockedByTitles = (item.dependsOn ?? [])
            .filter((depId) => getItemStatus(state, depId) !== 'approved')
            .map((depId) => track.items.find((i) => i.id === depId)?.title)
            .filter((t): t is string => Boolean(t))
          return (
            <ChecklistItemCard
              key={item.id}
              item={item}
              status={getItemStatus(state, item.id)}
              note={state.itemStates[item.id]?.note ?? ''}
              blocked={blocked}
              optional={isOptionalForSubtype(item, state.subtypeId)}
              blockedByTitles={blockedByTitles}
              onStatusChange={(s) => onStatusChange(item.id, s)}
              onNoteChange={(n) => onNoteChange(item.id, n)}
            />
          )
        })}
        {customItems.map((c) => (
          <CustomItemCard
            key={c.id}
            item={c}
            status={getItemStatus(state, c.id)}
            onStatusChange={(s) => onStatusChange(c.id, s)}
            onRemove={() => onRemoveCustom(c.id)}
          />
        ))}
      </div>
    </section>
  )
}
