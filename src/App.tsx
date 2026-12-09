import { useState, useEffect, useRef } from 'react'
import { updateMeetingProgress, fetchMeetings } from './api'
import type { Meeting } from './dataType'
import bgImg from './assets/background.png'
import Header from './components/Header'
import CommitteeChips from './components/CommitteeChips'
import DateTiles from './components/DateTiles'
import ProgressTable, { type TickField } from './components/ProgressTable'
import WindowControls from './components/WindowControls'
import { enable, isEnabled } from '@tauri-apps/plugin-autostart'

export default function App() {

  // const [items, setItems] = useState(meetings)
  const [selected, setSelected] = useState<string | null>(null)
  const [items, setItems] = useState<Meeting[]>([])
  const [error, setError] = useState<string | null>(null)
  const [pendingUndo, setPendingUndo] = useState<Record<number, boolean>>({})
  const pendingMeetings = useRef<Map<number, Meeting>>(new Map())
  const undoTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const committees = [...new Set(items.map((m) => m.committee))]
  const visible = selected ? items.filter((m) => m.committee === selected) : items
  const now = new Date()

  const upcoming = visible
    .filter((m) => new Date(m.date) > now)
    .sort((a, b) => a.date.localeCompare(b.date))

  const inProgress = visible
    .filter(
      (m) =>
        new Date(m.date) <= now &&
        !(m.completed && m.draftMinutes && m.finalMinutes) // still something to tick
    )
    .sort((a, b) => b.date.localeCompare(a.date))


  async function toggle(id: number, field: TickField) {
    const meeting = items.find((m) => m.id === id)
    if (!meeting) return


    if (field === 'finalMinutes' && pendingUndo[id]) {
      const timer = undoTimers.current.get(id)
    
      if (timer) clearTimeout(timer)
    
      pendingMeetings.current.delete(id)
      undoTimers.current.delete(id)

      setPendingUndo((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })

      const reverted = { ...meeting, finalMinutes: false }

      setItems((prev) =>
        prev.map((m) => m.id === id ? reverted : m)
      )

      return
    }

    const updatedMeeting = {
      ...meeting,
      [field]: !meeting[field]
    }

    setItems((prev) =>
      prev.map((m) => m.id === id ? updatedMeeting : m)
    )


    if (field === 'finalMinutes' && updatedMeeting.finalMinutes) {
      pendingMeetings.current.set(id, updatedMeeting)
    
      setPendingUndo((prev) => ({ ...prev, [id]: true }))
    
      const timer = setTimeout(async () => {
        undoTimers.current.delete(id)
        pendingMeetings.current.delete(id)
    
        setPendingUndo((prev) => {
          const next = { ...prev }
          delete next[id]
          return next
        })
    
        await saveMeeting(updatedMeeting)
    
      }, 60 * 60 * 1000)
    
      undoTimers.current.set(id, timer)
    
      return
    }

    // All other changes save immediately.
    await saveMeeting(updatedMeeting)
  }

  function undoFinalMinutes(id: number) {
    const timer = undoTimers.current.get(id)
  
    if (timer) clearTimeout(timer)
  
    undoTimers.current.delete(id)
    pendingMeetings.current.delete(id)
  
    setPendingUndo((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  
    setItems((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, finalMinutes: false }
          : m
      )
    )
  }

  async function saveMeeting(meeting: Meeting) {
    const payload = {
      id: meeting.id,
      completed: String(meeting.completed),
      draftMinutes: String(meeting.draftMinutes),
      finalMinutes: String(meeting.finalMinutes)
    }

    try {
      await updateMeetingProgress(payload)
    } catch (error) {
      console.error('Failed to update:', error)
      setError('Failed to save progress')
    }
  }

  useEffect(() => {
    const load = () =>
    fetchMeetings()
    .then((data) => {
      setItems(
        data.map((m) =>
          pendingMeetings.current.get(m.id) ?? m
        )
      )
      setError(null)
    })
    .catch(() => setError("Couldn't refresh"))

    load()
    const timer = setInterval(load, 60_000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    return () => {
      undoTimers.current.forEach((timer) => clearTimeout(timer))
      undoTimers.current.clear()
    }
  }, [])

  useEffect(() => {
    isEnabled().then((enabled) => {
      if (!enabled) {
        enable()
      }
    })
  }, [])
  return (

    <div className="relative h-screen w-3/5 overflow-hidden rounded-3xl bg-[#03132b] text-slate-100">

      <img
        src={bgImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />

      <div className="relative z-10 h-full overflow-y-auto p-6 pr-3 themed-scroll">
        <div className="flex h-8 w-full items-center justify-between">


          <div
            data-tauri-drag-region
            className="h-full flex-1 cursor-move"
          />


          <WindowControls />

        </div>
        {error && (
          <p className="mb-3 text-sm text-red-400">
            {error}
          </p>
        )}
        <Header upcoming={upcoming} />
        <CommitteeChips committees={committees} selected={selected} onSelect={setSelected} />
        <DateTiles upcoming={upcoming} />

        <h4 className="mb-3 font-semibold">
          In progress
          <span className="ml-2 text-xs font-normal text-slate-400">
            {String(inProgress.length).padStart(2, '0')}
          </span>
        </h4>
        <ProgressTable
  rows={inProgress}
  onToggle={toggle}
  pendingUndo={pendingUndo}
  onUndo={undoFinalMinutes}
/>
      </div>

    </div>
  )
}

