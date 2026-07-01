import { Minus, Plus } from "lucide-react"

interface Props {
  label: string
  name: string
  value: number
  onChange: (v: number) => void
  step?: number
  min?: number
  max?: number
  unit?: string
}

export default function NumberInput({ label, name, value, onChange, step = 0.1, min = 0, max, unit }: Props) {
  const dec = () => onChange(Math.max(min, Number((value - step).toFixed(1))))
  const inc = () => onChange(max !== undefined ? Math.min(max, Number((value + step).toFixed(1))) : Number((value + step).toFixed(1)))

  return (
    <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-3">
      <label className="block text-xs font-medium text-neutral-400 mb-2 text-center uppercase tracking-wider">{label}</label>
      <div className="flex items-center justify-between">
        <button type="button" onClick={dec} className="bg-neutral-800 hover:bg-neutral-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
          <Minus size={18} />
        </button>
        <div className="text-xl font-bold font-mono">
          {value.toFixed(step < 1 ? 1 : 0)} <span className="text-xs text-neutral-500 font-sans">{unit}</span>
          <input type="hidden" name={name} value={value} />
        </div>
        <button type="button" onClick={inc} className="bg-amber-600 hover:bg-amber-500 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-lg shadow-amber-500/20">
          <Plus size={18} />
        </button>
      </div>
    </div>
  )
}
