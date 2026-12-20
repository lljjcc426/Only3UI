import { Minus, Plus } from 'lucide-react'
import { GlassCounter } from '@/core/glass-counter'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassStepperProps {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  label?: string
  className?: string
}

/**
 * GlassStepper (Step) — compact numeric glass pill paired with a rolling drum counter.
 */
export function GlassStepper({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  label,
  className,
}: GlassStepperProps) {
  const { reducedTransparency } = useOnly3UI()
  const dec = () => onChange(Math.max(min, Number((value - step).toFixed(4))))
  const inc = () => onChange(Math.min(max, Number((value + step).toFixed(4))))

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      {label && <span className="text-[12.5px] font-medium text-[var(--o3-ink)]">{label}</span>}
      <div
        data-glass-host={!reducedTransparency ? '' : undefined}
        className={cn(
          'relative isolate inline-flex h-8 items-center rounded-full p-0.5',
          reducedTransparency
            ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)]'
            : 'o3-material-surface bg-white/75 dark:bg-white/[0.08]',
        )}
      >
        {!reducedTransparency && (
          <Only3GlassLayer material="clear" blur={3} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={999} />
        )}
        <button
          type="button"
          aria-label="减少"
          disabled={value <= min}
          onClick={dec}
          className="relative z-10 inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink)] hover:bg-black/[0.06] disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-white/[0.12]"
        >
          <Minus className="size-3.5" />
        </button>
        <span className="relative z-10 flex min-w-[52px] items-baseline justify-center gap-0.5 px-2 font-mono text-[12.5px] font-semibold text-[var(--o3-ink)] tabular-nums">
          <GlassCounter value={value} follow />
          {unit && <span className="text-[10.5px] font-normal text-[var(--o3-ink-muted)]">{unit}</span>}
        </span>
        <button
          type="button"
          aria-label="增加"
          disabled={value >= max}
          onClick={inc}
          className="relative z-10 inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink)] hover:bg-black/[0.06] disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-white/[0.12]"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
