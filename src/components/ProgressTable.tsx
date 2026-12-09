import { committeeColors, type Meeting } from '../dataType'
import Tick from './Tick'
import { Undo2 } from 'lucide-react'

// The three columns that can be ticked
export type TickField = 'completed' | 'draftMinutes' | 'finalMinutes'

type ProgressTableProps = {
  rows: Meeting[]
  onToggle: (id: number, field: TickField) => void
  pendingUndo: Record<number, boolean> 
  onUndo: (id: number) => void
}

// One shared column layout so the header and every row line up
const GRID = 'grid grid-cols-[50px_minmax(0,1fr)_45px_45px_45px] items-center gap-1 px-2'

export default function ProgressTable({ rows,
  onToggle,
  pendingUndo,
  onUndo }: ProgressTableProps) {
  return (
    <div className="w-full min-w-0 overflow-x-auto rounded-2xl border border-pink-500/45 bg-[#06293d]/60 backdrop-blur-md">
      {/* Column headings */}
      <div className={`${GRID} py-3 text-[8px] uppercase tracking-tight leading-tight text-slate-400`}>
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

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px]" style={{ color }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                {m.committee}
              </div>
              <div className="min-w-0 truncate text-sm" title={m.title}>
                {m.title}
              </div>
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
            <div className="flex items-center justify-center gap-1">
              <Tick
                checked={m.finalMinutes}
                disabled={!m.completed}
                onChange={() => onToggle(m.id, 'finalMinutes')}
              />

              {pendingUndo[m.id] && (
                <button
                  onClick={() => onUndo(m.id)}
                  title="Undo final minutes circulation"
                  className="text-purple-300 hover:text-white transition-colors"
                >
                  <Undo2 size={16} />
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}