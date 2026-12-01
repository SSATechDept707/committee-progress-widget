import { Check } from 'lucide-react'

type TickProps = {
  checked: boolean
  disabled?: boolean
  onChange: () => void
}

export default function Tick({ checked, disabled = false, onChange }: TickProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`flex h-5 w-5 items-center justify-center rounded-md border transition [-webkit-app-region:no-drag] ${
        checked
          ? 'border-cyan-300 bg-cyan-400/30 text-cyan-100'
          : 'border-slate-500/60 bg-transparent'
      } ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:border-cyan-300'}`}
    >
      {checked && <Check size={14} />}
    </button>
  )
}