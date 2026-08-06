import type { Status, TrackId } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { newProjectState } from './lib/projectLogic'
import Onboarding from './components/Onboarding'
import Dashboard from './components/Dashboard'

const STORAGE_KEY = 'permitpath.project.v1'

export default function App() {
  const [state, setState] = useLocalStorage(STORAGE_KEY, newProjectState())

  const handleStart = (track: TrackId, subtypeId: string, businessName: string) => {
    setState({ ...newProjectState(), track, subtypeId, businessName })
  }

  const handleStatusChange = (itemId: string, status: Status) => {
    setState((prev) => ({
      ...prev,
      itemStates: {
        ...prev.itemStates,
        [itemId]: { status, note: prev.itemStates[itemId]?.note ?? '' },
      },
    }))
  }

  const handleNoteChange = (itemId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      itemStates: {
        ...prev.itemStates,
        [itemId]: { status: prev.itemStates[itemId]?.status ?? 'not_started', note },
      },
    }))
  }

  const handleAddCustom = (title: string, agency: string, notes: string, phaseId: string) => {
    const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    setState((prev) => ({
      ...prev,
      customItems: [...prev.customItems, { id, title, agency, notes, phaseId }],
    }))
  }

  const handleRemoveCustom = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((c) => c.id !== itemId),
      itemStates: Object.fromEntries(Object.entries(prev.itemStates).filter(([id]) => id !== itemId)),
    }))
  }

  const handleRestart = () => {
    if (window.confirm('Start a new project? This clears your current checklist progress.')) {
      setState(newProjectState())
    }
  }

  if (!state.track || !state.subtypeId) {
    return <Onboarding onStart={handleStart} />
  }

  return (
    <Dashboard
      state={state}
      onStatusChange={handleStatusChange}
      onNoteChange={handleNoteChange}
      onAddCustom={handleAddCustom}
      onRemoveCustom={handleRemoveCustom}
      onRestart={handleRestart}
    />
  )
}
