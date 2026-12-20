import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import { GlassCounter } from '@/vendor/liquid-glass/glass-counter'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

export interface StatsRange {
  id: string
  label: string
  value: number
  unit: string
  delta: string
  points: number[]
}

const DEFAULT_RANGES: StatsRange[] = [
  { id: '7d', label: '7 日', value: 12840, unit: '次', delta: '+14.2%', points: [38, 44, 41, 56, 62, 58, 76] },
  { id: '30d', label: '30 日', value: 48210, unit: '次', delta: '+28.6%', points: [24, 35, 33, 49, 53, 66, 84] },
  { id: '90d', label: '90 日', value: 142900, unit: '次', delta: '+41.0%', points: [18, 29, 42, 46, 64, 71, 92] },
]

/**
 * GlassStatsWidget — Apple-neutral KPI sparkline card with GlassCounter drum transition
 * and interactive hover point readout.
 */
export function GlassStatsWidget({
  title = '组件调用量',
  ranges = DEFAULT_RANGES,
  className,
}: {
  title?: string
  ranges?: StatsRange[]
  className?: string
}) {
  const [rangeId, setRangeId] = useState(ranges[0]?.id ?? '')
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const current = ranges.find((r) => r.id === rangeId) ?? ranges[0]
  if (!current) return null

  const max = Math.max(...current.points, 1)
  const min = Math.min(...current.points, 0)
  const span = Math.max(1, max - min)
  const coords = current.points.map((v, i) => ({
    x: (i / Math.max(1, current.points.length - 1)) * 220,
    y: 54 - ((v - min) / span) * 44,
    v,
  }))
  const linePath = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const areaPath = `${linePath} L 220 60 L 0 60 Z`
  const activePt = hoverIdx !== null ? coords[hoverIdx] : null

  return (
    <GlassCard preset="card" forceMaterial radius={24} className={cn('w-full max-w-[300px] p-4.5', className)}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-medium text-[var(--o3-ink-muted)]">{title}</span>
          <div className="inline-flex rounded-full bg-black/[0.05] p-0.5 dark:bg-white/[0.08]">
            {ranges.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRangeId(r.id)
                  setHoverIdx(null)
                }}
                className={cn(
                  'cursor-pointer rounded-full px-2 py-0.5 text-[10.5px] font-medium transition-colors',
                  r.id === current.id
                    ? 'bg-white text-[var(--o3-ink)] shadow-sm dark:bg-white/20'
                    : 'text-[var(--o3-ink-muted)] hover:text-[var(--o3-ink)]',
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1 text-[28px] leading-none font-semibold tracking-[-0.03em] text-[var(--o3-ink)] tabular-nums">
            <GlassCounter value={activePt ? Math.round((activePt.v / max) * current.value) : current.value} />
            <span className="text-[12px] font-medium text-[var(--o3-ink-muted)]">{current.unit}</span>
          </div>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#34C759]/12 px-2 py-0.5 text-[11px] font-semibold text-[#1E8E3E] dark:bg-[#30D158]/16 dark:text-[#6EE78E]">
            <TrendingUp className="size-3" />
            {current.delta}
          </span>
        </div>

        <svg
          viewBox="0 0 220 62"
          className="h-[62px] w-full overflow-visible"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="o3-spark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#007AFF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#007AFF" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#o3-spark-fill)" />
          <path d={linePath} fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {coords.map((pt, i) => (
            <g key={i} onMouseEnter={() => setHoverIdx(i)} className="cursor-pointer">
              <rect x={pt.x - 16} y={0} width={32} height={62} fill="transparent" />
              {hoverIdx === i && (
                <>
                  <line x1={pt.x} y1={4} x2={pt.x} y2={60} stroke="#007AFF" strokeOpacity="0.3" strokeDasharray="2 2" />
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#007AFF" stroke="#FFFFFF" strokeWidth="1.5" />
                </>
              )}
            </g>
          ))}
        </svg>
      </div>
    </GlassCard>
  )
}
