import { useState, useEffect } from 'react'
import { updateMeetingProgress, fetchMeetings } from './api'
import type { Meeting } from './dataType'
import bgImg from './assets/background.png'
import Header from './components/Header'
import CommitteeChips from './components/CommitteeChips'
import DateTiles from './components/DateTiles'
import ProgressTable, { type TickField } from './components/ProgressTable'
import WindowControls from './components/WindowControls'
import { getCurrentWindow } from '@tauri-apps/api/window'

export default function App() {

  // const [items, setItems] = useState(meetings)
  const [selected, setSelected] = useState<string | null>(null)
  const [items, setItems] = useState<Meeting[]>([])
  const [error, setError] = useState<string | null>(null)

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
    const meeting = items.find((m) => m.id === id);
    if (!meeting) return;

    const updatedMeeting = {
      ...meeting,
      [field]: !meeting[field]
    };

    setItems((prev) =>
      prev.map((m) => m.id === id ? updatedMeeting : m)
    );

    // ADD THIS: Prepare and inspect the payload
    const payload = {
      id: meeting.id,
      completed: String(updatedMeeting.completed),
      draftMinutes: String(updatedMeeting.draftMinutes),
      finalMinutes: String(updatedMeeting.finalMinutes)
    };

    console.log("POST payload:", payload);

    try {
      await updateMeetingProgress(payload);
    } catch (error) {
      console.error('Failed to update:', error);
      setError('Failed to save progress');
    }
  }


  useEffect(() => {
    const load = () =>
      fetchMeetings()
        .then((data) => { setItems(data); setError(null) })
        .catch(() => setError("Couldn't refresh"))

    load()
    const timer = setInterval(load, 60_000)
    return () => clearInterval(timer)
  }, [])

  return (

    <div className="relative h-screen w-full overflow-hidden rounded-3xl bg-[#03132b] text-slate-100">

      <img
        src={bgImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />

      <div className="relative z-10 h-full overflow-y-auto p-6 pr-3 themed-scroll">
        <div  onMouseDown={(e) => {
              if (e.button === 0) {
                getCurrentWindow().startDragging()
              }
            }}
            className="flex h-8 w-full items-center justify-between">
          {/* <div
            onMouseDown={(e) => {
              if (e.button === 0) {
                getCurrentWindow().startDragging()
              }
            }}
            className="flex h-full flex-1 cursor-move items-center px-3 text-sm text-slate-300"
          >
          </div> */}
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

        <h2 className="mb-3 text-2xl font-semibold">
          In progress
          <span className="ml-2 text-xs font-normal text-slate-400">
            {String(inProgress.length).padStart(2, '0')}
          </span>
        </h2>
        <ProgressTable rows={inProgress} onToggle={toggle} />
      </div>

    </div>
  )
}

