import { committeeColors, type Meeting } from '../dataType'
import Tick from './Tick'

// The three columns that can be ticked
export type TickField = 'completed' | 'draftMinutes' | 'finalMinutes'

type ProgressTableProps = {
  rows: Meeting[]
  onToggle: (id: number, field: TickField) => void
}

// One shared column layout so the header and every row line up
const GRID = 'grid grid-cols-[90px_1fr_110px_110px_110px] items-center gap-3 px-5'

export default function ProgressTable({ rows, onToggle }: ProgressTableProps) {
  return (
    <div className="scrollbar-none overflow-hidden rounded-2xl border border-pink-500/45 bg-[#06293d]/60 backdrop-blur-md">
      {/* Column headings */}
      <div className={`${GRID} py-3 text-[10px] uppercase tracking-wider text-slate-400`}>
        <span>Date</span>
        <span>Meeting</span>
        <span className="text-center">Completed</span>
        <span className="text-center">Draft minutes approved</span>
        <span className="text-center">Final minutes circulated</span>
      </div>

      {rows.length === 0 && (
        <p className="px-5 py-6 text-sm text-slate-400">Nothing outstanding.</p>
      )}

      {rows.map((m) => {
        const color = committeeColors[m.committee]
        const date = new Date(m.date)
          .toLocaleDateString('en-SG', { day: '2-digit', month: 'short' })
          .toUpperCase()

        return (
          <div key={m.id} className={`${GRID} py-4  odd:bg-white/[0.02]`}>
            <span className="text-xs tracking-wider text-slate-400">{date}</span>

            <div>
              <div className="flex items-center gap-1.5 text-[11px]" style={{ color }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                {m.committee}
              </div>
              <div className="text-sm">{m.title}</div>
            </div>

            <div className="flex justify-center">
              <Tick checked={m.completed} onChange={() => onToggle(m.id, 'completed')} />
            </div>
            <div className="flex justify-center">
              <Tick
                checked={m.draftMinutes}
                disabled={!m.completed}
                onChange={() => onToggle(m.id, 'draftMinutes')}
              />
            </div>
            <div className="flex justify-center">
              <Tick
                checked={m.finalMinutes}
                disabled={!m.completed}
                onChange={() => onToggle(m.id, 'finalMinutes')}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}