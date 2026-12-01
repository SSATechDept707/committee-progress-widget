import type { Meeting } from '../mockData'

type HeaderProps = {
  upcoming: Meeting[]
}

export default function Header({ upcoming }: HeaderProps) {
  // "8" becomes "08"
  const count = String(upcoming.length).padStart(2, '0')

  // Month label comes from the first upcoming meeting; empty if there are none
  const month = upcoming[0]
    ? new Date(upcoming[0].date)
        .toLocaleDateString('en-SG', { month: 'long', year: 'numeric' })
        .toUpperCase()
    : ''

  return (
    <header className="mb-6 [-webkit-app-region:drag]">
      <h1 className="text-3xl font-semibold">Committee Progress</h1>

      <div className="mt-6 flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold">
          Upcoming Meetings
          <span className="ml-2 text-xs font-normal text-slate-400">{count}</span>
        </h2>
        <span className="text-xs tracking-widest text-slate-400">{month}</span>
      </div>
    </header>
  )
}