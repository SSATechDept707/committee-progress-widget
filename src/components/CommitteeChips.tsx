import { committeeColors } from '../dataType'

type CommitteeChipsProps = {
  committees: string[]
  selected: string | null
  onSelect: (name: string | null) => void
}

export default function CommitteeChips({ committees, selected, onSelect }: CommitteeChipsProps) {
  return (
    <section className="w-3/5 mb-6">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="tracking-widest text-slate-400">COMMITTEES</span>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="text-cyan-300 hover:underline [-webkit-app-region:no-drag]"
        >
          Show all
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {committees.filter((name) =>  name && name.trim() !== "").map((name) => {
          const active = selected === name
          return (
            <button
              key={name}
              type="button"
              // clicking the active chip clears the filter, otherwise select it
              onClick={() => onSelect(active ? null : name)}
              className={`flex min-w-0 items-center gap-2 rounded-lg border px-2 py-2 text-xs transition [-webkit-app-region:no-drag] ${
                active
                  ? 'border-cyan-300/60 bg-cyan-300/15'
                  : 'border-cyan-200/10 bg-[#06293d]/60 hover:border-cyan-200/30'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: committeeColors[name] }}
              />
              <span className="min-w-0 truncate">
  {name}
</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}