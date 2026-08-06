type Props = {
  pct: number
  label?: string
  size?: 'sm' | 'lg'
}

export default function ProgressBar({ pct, label, size = 'lg' }: Props) {
  const height = size === 'lg' ? 'h-3' : 'h-1.5'
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex items-center justify-between text-sm text-slate-600">
          <span>{label}</span>
          <span className="font-medium text-slate-800">{pct}%</span>
        </div>
      )}
      <div className={`w-full ${height} overflow-hidden rounded-full bg-slate-200`}>
        <div
          className={`${height} rounded-full bg-brand-500 transition-all duration-300`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
