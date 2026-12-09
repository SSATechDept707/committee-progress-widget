import type { Meeting } from '../dataType'

type HeaderProps = {
  upcoming: Meeting[]
}

export default function Header({ upcoming }: HeaderProps) {


  // Month label comes from the first upcoming meeting; empty if there are none
  const month = upcoming[0]
    ? new Date(upcoming[0].date)
        .toLocaleDateString('en-SG', { month: 'long', year: 'numeric' })
        .toUpperCase()
    : ''

  return (
    <header className="mb-6 [-webkit-app-region:drag]">
      <h2 className="text-fuchsia-500 font-semibold">Committee Progress Tracker</h2>

      <div className="mt-6 flex items-baseline justify-between">
        <h4 className="font-semibold">
          Upcoming Meetings
        </h4>
        <span className="text-xs tracking-widest text-slate-400">{month}</span>
      </div>
    </header>
  )
}