import { committeeColors, type Meeting } from '../dataType'

type DateTilesProps = {
  upcoming: Meeting[]
}

export default function DateTiles({ upcoming }: DateTilesProps) {
  return (
    <section className="mb-8 flex gap-3 overflow-x-auto pb-1">
      {upcoming.slice(0, 8).map((m) => {
        const d = new Date(m.date)
        const color = committeeColors[m.committee]

        return (
          <div
            key={m.id}
            className="min-w-[88px] flex-1 rounded-2xl border border-pink-500/45 bg-[#06293d]/60 p-3 backdrop-blur-md"
          >
            <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              {d.toLocaleDateString('en-SG', { weekday: 'short' }).toUpperCase()}
            </div>

            <div className="my-2 text-3xl font-light" style={{ color }}>
              {d.toLocaleDateString('en-SG', { day: '2-digit' })}
            </div>

            <div className="text-[10px] tracking-widest text-slate-400">
              {d.toLocaleDateString('en-SG', { month: 'short' }).toUpperCase()}
            </div>
          </div>
        )
      })}
    </section>
  )
}