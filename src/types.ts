export type TrackId = 'restaurant' | 'builder'

export type ProjectSubtype = {
  id: string
  label: string
  description: string
}

export type Status = 'not_started' | 'in_progress' | 'submitted' | 'approved'

export const STATUS_ORDER: Status[] = ['not_started', 'in_progress', 'submitted', 'approved']

export const STATUS_LABEL: Record<Status, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  submitted: 'Submitted / Scheduled',
  approved: 'Approved / Passed',
}

export type ItemKind = 'license' | 'permit' | 'plan_review' | 'inspection' | 'certificate'

export type Phase = {
  id: string
  label: string
  blurb: string
}

export type ChecklistItem = {
  id: string
  phaseId: string
  kind: ItemKind
  title: string
  agency: string
  description: string
  documents: string[]
  tips?: string
  dependsOn?: string[]
  optionalFor?: string[]
  /** subtype ids this item applies to; omit for "applies to all subtypes on this track" */
  appliesTo?: string[]
}

export type Track = {
  id: TrackId
  label: string
  tagline: string
  subtypes: ProjectSubtype[]
  phases: Phase[]
  items: ChecklistItem[]
}

export type CustomItem = {
  id: string
  title: string
  agency: string
  notes: string
  phaseId: string
}

export type ItemState = {
  status: Status
  note: string
}

export type ProjectState = {
  track: TrackId | null
  subtypeId: string | null
  businessName: string
  itemStates: Record<string, ItemState>
  customItems: CustomItem[]
  createdAt: string
}
