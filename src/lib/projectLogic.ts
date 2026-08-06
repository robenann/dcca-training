import type { ChecklistItem, ProjectState, Status, Track } from '../types'

export function itemAppliesToSubtype(item: ChecklistItem, subtypeId: string | null): boolean {
  if (!item.appliesTo || item.appliesTo.length === 0) return true
  if (!subtypeId) return true
  return item.appliesTo.includes(subtypeId)
}

export function isOptionalForSubtype(item: ChecklistItem, subtypeId: string | null): boolean {
  if (!subtypeId) return false
  return item.optionalFor?.includes(subtypeId) ?? false
}

export function getVisibleItems(track: Track, subtypeId: string | null): ChecklistItem[] {
  return track.items.filter((item) => itemAppliesToSubtype(item, subtypeId))
}

export function getItemStatus(state: ProjectState, itemId: string): Status {
  return state.itemStates[itemId]?.status ?? 'not_started'
}

export function isItemBlocked(track: Track, state: ProjectState, item: ChecklistItem): boolean {
  if (!item.dependsOn || item.dependsOn.length === 0) return false
  return item.dependsOn.some((depId) => {
    const dep = track.items.find((i) => i.id === depId)
    if (!dep) return false
    return getItemStatus(state, depId) !== 'approved'
  })
}

export function computeProgress(track: Track, state: ProjectState) {
  const visible = getVisibleItems(track, state.subtypeId)
  const total = visible.length + state.customItems.length
  const done =
    visible.filter((i) => getItemStatus(state, i.id) === 'approved').length +
    state.customItems.filter((c) => getItemStatus(state, c.id) === 'approved').length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return { total, done, pct }
}

export function computePhaseProgress(track: Track, state: ProjectState, phaseId: string) {
  const items = getVisibleItems(track, state.subtypeId).filter((i) => i.phaseId === phaseId)
  const custom = state.customItems.filter((c) => c.phaseId === phaseId)
  const total = items.length + custom.length
  const done =
    items.filter((i) => getItemStatus(state, i.id) === 'approved').length +
    custom.filter((c) => getItemStatus(state, c.id) === 'approved').length
  return { total, done }
}

export function newProjectState(): ProjectState {
  return {
    track: null,
    subtypeId: null,
    businessName: '',
    itemStates: {},
    customItems: [],
    createdAt: new Date().toISOString(),
  }
}
