import { useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

/**
 * GlassMusicMiniBar — floating Liquid Glass compact audio mini-bar with animated equalizer,
 * play/pause toggle, and clickable progress scrub bar.
 */
export function GlassMusicMiniBar({
  title = 'Morning Mist',
  artist = 'Studio Ambient',
  className,
}: {
  title?: string
  artist?: string
  className?: string
}) {
  const { reducedMotion } = useOnly3UI()
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(42)

  return (
    <GlassCard preset="toolbar" forceMaterial radius={999} className={cn('w-full max-w-[360px] px-3 py-2', className)}>
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#007AFF] to-[#30B0C7] text-white shadow-sm">
          <div className="flex h-3.5 items-end gap-[2px]">
            {[0.55, 0.95, 0.65, 0.85].map((h, i) => (
              <span
                key={i}
                className={cn(
                  'w-[2.5px] rounded-full bg-white transition-all duration-300',
                  playing && !reducedMotion && 'animate-pulse',
                )}
                style={{
                  height: playing ? `${Math.round(h * 14)}px` : '4px',
                  animationDelay: `${i * 140}ms`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[13px] font-semibold text-[var(--o3-ink)]">{title}</span>
            <span className="shrink-0 text-[10.5px] text-[var(--o3-ink-muted)] tabular-nums">{progress}%</span>
          </div>
          <span className="truncate text-[11px] leading-none text-[var(--o3-ink-muted)]">{artist}</span>
          <button
            type="button"
            aria-label="拖动进度"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              setProgress(Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100))))
            }}
            className="mt-0.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-black/[0.09] dark:bg-white/[0.14]"
          >
            <span className="block h-full rounded-full bg-[#007AFF] transition-all duration-200 dark:bg-[#0A84FF]" style={{ width: `${progress}%` }} />
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            aria-label={playing ? '暂停' : '播放'}
            onClick={() => setPlaying((p) => !p)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/[0.06] text-[var(--o3-ink)] hover:bg-black/[0.11] dark:bg-white/[0.12] dark:hover:bg-white/[0.18]"
          >
            {playing ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current pl-0.5" />}
          </button>
          <button
            type="button"
            aria-label="下一首"
            onClick={() => setProgress((p) => (p >= 90 ? 10 : p + 18))}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
          >
            <SkipForward className="size-3.5" />
          </button>
        </div>
      </div>
    </GlassCard>
  )
}
