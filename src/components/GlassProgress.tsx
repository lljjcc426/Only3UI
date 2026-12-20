import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassProgressProps {
  value?: number
  label?: string
  showValue?: boolean
  indeterminate?: boolean
  tone?: 'accent' | 'success' | 'warning'
  className?: string
}

/**
 * GlassProgress (Measure) — translucent recessed progress rail with specular liquid fill
 * and optional flowing shimmer.
 */
export function GlassProgress({
  value = 60,
  label,
  showValue = true,
  indeterminate = false,
  tone = 'accent',
  className,
}: GlassProgressProps) {
  const { reducedMotion } = useOnly3UI()
  const clamped = Math.max(0, Math.min(100, value))
  const fillBg =
    tone === 'success' ? 'bg-emerald-500' : tone === 'warning' ? 'bg-amber-500' : 'bg-[var(--o3-accent)]'

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {(label || (showValue && !indeterminate)) && (
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="font-medium text-[var(--o3-ink)]">{label}</span>
          {showValue && !indeterminate && (
            <span className="font-mono text-[var(--o3-ink-muted)] tabular-nums">{Math.round(clamped)}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : clamped}
        className="relative h-2.5 w-full overflow-hidden rounded-full border border-black/[0.06] bg-black/[0.07] shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)] dark:border-white/[0.1] dark:bg-white/[0.1]"
      >
        {indeterminate ? (
          <span
            className={cn(
              'absolute inset-y-0 left-0 w-2/5 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]',
              fillBg,
              !reducedMotion && 'animate-[o3-slide-indeterminate_1.35s_ease-in-out_infinite]',
            )}
          />
        ) : (
          <span
            className={cn(
              'block h-full rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.48)]',
              fillBg,
              !reducedMotion && 'transition-[width] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]',
            )}
            style={{ width: `${Math.max(clamped > 0 ? 4 : 0, clamped)}%` }}
          />
        )}
      </div>
    </div>
  )
}
