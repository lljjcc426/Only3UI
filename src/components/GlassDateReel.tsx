import { useState } from 'react'
import { createDateInputController } from '@ui-sdk/react/date-input'
import { GlassDateReel as UpstreamDateReel } from '@/vendor/liquid-glass/glass-date-reel'
import { cn } from '@/lib/cn'

export interface GlassDateReelProps {
  hour: number
  minute: number
  onChange: (next: { hour: number; minute: number }) => void
  className?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * GlassDateReel (Spin) — fused with bilalgursen/liquid-glass inertial drum wheel
 * with rubber-band stretch, styled cleanly in Only3UI tokens.
 */
export function GlassDateReel({ hour, minute, onChange, className }: GlassDateReelProps) {
  const [controller] = useState(createDateInputController)
  const isoTime = `${pad(hour)}:${pad(minute)}`

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-[24px] border border-black/[0.08] bg-white/88 px-6 py-2 shadow-[0_6px_20px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/[0.15] dark:bg-[#1C1C1E]/85',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-1/2 h-[36px] -translate-y-1/2 rounded-[11px] bg-black/[0.055] dark:bg-white/[0.1]"
      />
      <UpstreamDateReel
        aria-label="选择时间"
        mode="time"
        hourCycle={24}
        intro={false}
        controller={controller}
        defaultValue={isoTime}
        onValueChange={(next) => {
          if (!next) return
          const [hStr, mStr] = next.split(':')
          const h = Number(hStr)
          const m = Number(mStr)
          if (Number.isFinite(h) && Number.isFinite(m)) onChange({ hour: h, minute: m })
        }}
      />
    </div>
  )
}

export { UpstreamDateReel as GlassFullDateReel, createDateInputController }
