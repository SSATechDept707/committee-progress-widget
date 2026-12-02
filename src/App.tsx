import { useState, useEffect } from 'react'
import { fetchMeetings } from './api'
//import { meetings } from './mockData'
import bgImg from './assets/background.png'
import Header from './components/Header'
import CommitteeChips from './components/CommitteeChips'
import DateTiles from './components/DateTiles'
import ProgressTable, { type TickField } from './components/ProgressTable'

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


  function toggle(id: number, field: TickField) {
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: !m[field] } : m)))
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
    
    <div className="relative h-screen w-[860px] overflow-hidden rounded-3xl bg-[#03132b] text-slate-100">
   
      <img
        src={bgImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />

      <div className="relative z-10 h-full overflow-y-auto p-6">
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

