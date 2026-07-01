interface Props {
  label: string
  name: string
  value: number
  onChange: (v: number) => void
}

export default function SensoryInput({ label, name, value, onChange }: Props) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-neutral-300">{label}</label>
        <span className="text-amber-500 font-bold">{value}/5</span>
      </div>
      <div className="flex justify-between gap-2">
        {[1, 2, 3, 4, 5].map(v => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
              value === v 
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/20' 
                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 border border-neutral-700'
            }`}
          >
            {v}
          </button>
        ))}
        <input type="hidden" name={name} value={value} />
      </div>
    </div>
  )
}
