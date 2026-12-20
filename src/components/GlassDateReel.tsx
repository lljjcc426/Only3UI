import { useEffect, useRef } from 'react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

export interface GlassDateReelProps {
  hour: number
  minute: number
  onChange: (next: { hour: number; minute: number }) => void
  className?: string
}

const HOURS = Array.from({ length: 24 }, (_, i) => i)
const MINUTES = Array.from({ length: 60 }, (_, i) => i)

/**
 * GlassDateReel (Spin) — iOS/macOS wheel drum picker with inertial snap scrolling
 * behind a subtle translucent selection band.
 */
export function GlassDateReel({ hour, minute, onChange, className }: GlassDateReelProps) {
  return (
    <GlassCard preset="card" forceMaterial radius={22} className={cn('relative w-[224px] p-3', className)}>
      <div className="relative flex h-[156px] items-center justify-center gap-2 overflow-hidden">
        {/* Flat glass selection lens band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-1/2 z-0 h-9 -translate-y-1/2 rounded-[11px] border border-white/70 bg-black/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/16 dark:bg-white/[0.10]"
        />
        <WheelColumn
          label="时"
          values={HOURS}
          selected={hour}
          onSelect={(h) => onChange({ hour: h, minute })}
        />
        <span className="relative z-10 pb-0.5 text-[16px] font-semibold text-[var(--o3-ink-muted)]">:</span>
        <WheelColumn
          label="分"
          values={MINUTES}
          selected={minute}
          onSelect={(m) => onChange({ hour, minute: m })}
        />
      </div>
    </GlassCard>
  )
}

function WheelColumn({
  label,
  values,
  selected,
  onSelect,
}: {
  label: string
  values: number[]
  selected: number
  onSelect: (val: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const itemH = 36

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = selected * itemH
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-label={label}
      className="relative z-10 h-full w-16 snap-y snap-mandatory overflow-y-auto py-[60px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 32%, black 68%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 32%, black 68%, transparent 100%)',
      }}
      onScroll={(e) => {
        const idx = Math.round(e.currentTarget.scrollTop / itemH)
        const next = values[Math.max(0, Math.min(values.length - 1, idx))]
        if (next !== undefined && next !== selected) onSelect(next)
      }}
    >
      {values.map((v) => {
        const active = v === selected
        return (
          <button
            key={v}
            type="button"
            onClick={() => {
              onSelect(v)
              ref.current?.scrollTo({ top: v * itemH, behavior: 'smooth' })
            }}
            className={cn(
              'flex h-[36px] w-full snap-center cursor-pointer items-center justify-center font-mono tabular-nums transition-all',
              active
                ? 'scale-105 text-[18px] font-semibold text-[var(--o3-ink)]'
                : 'text-[14px] text-[var(--o3-ink)] opacity-45 hover:opacity-80',
            )}
          >
            {String(v).padStart(2, '0')}
          </button>
        )
      })}
    </div>
  )
}
