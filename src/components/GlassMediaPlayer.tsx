import { useEffect, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

/**
 * GlassMediaPlayer (Play) — iOS 26 / macOS Tahoe Control Center frosted media card
 * with interactive play/pause spring state, seek scrubber, and mute toggle.
 */
export function GlassMediaPlayer({
  title = 'Nocturne in C♯ Minor',
  artist = 'Ambient Studio · Lossless',
  durationSec = 214,
  className,
}: {
  title?: string
  artist?: string
  durationSec?: number
  className?: string
}) {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(74)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setProgress((p) => (p >= durationSec ? 0 : p + 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [playing, durationSec])

  const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
  const pct = Math.min(100, (progress / Math.max(1, durationSec)) * 100)

  return (
    <GlassCard
      preset="card"
      forceMaterial
      radius={24}
      className={cn('w-full max-w-[300px] p-4', className)}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#1D1D1F] text-white shadow-[0_6px_16px_rgba(0,0,0,0.22)] dark:bg-white/14">
          <div className="flex items-end gap-[3px]" aria-hidden="true">
            <span className={cn('w-[3px] rounded-full bg-white transition-all', playing ? 'h-4 animate-pulse' : 'h-2')} />
            <span className={cn('w-[3px] rounded-full bg-white/85 transition-all', playing ? 'h-5 animate-pulse [animation-delay:140ms]' : 'h-3.5')} />
            <span className={cn('w-[3px] rounded-full bg-white/75 transition-all', playing ? 'h-3 animate-pulse [animation-delay:260ms]' : 'h-2.5')} />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--o3-ink)]">{title}</div>
          <div className="truncate text-[11.5px] text-[var(--o3-ink-muted)]">{artist}</div>
        </div>
        <button
          type="button"
          aria-label={muted ? '取消静音' : '静音'}
          onClick={() => setMuted((m) => !m)}
          className="cursor-pointer rounded-full p-1.5 text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.12]"
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
      </div>

      {/* Interactive scrubber */}
      <div className="mt-4 flex flex-col gap-1">
        <input
          type="range"
          min={0}
          max={durationSec}
          value={progress}
          aria-label="播放进度"
          onChange={(e) => setProgress(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-black/[0.12] accent-[#007AFF] dark:bg-white/[0.18] dark:accent-[#0A84FF]"
          style={{
            background: `linear-gradient(to right, var(--o3-accent) ${pct}%, rgba(120,120,128,0.22) ${pct}%)`,
          }}
        />
        <div className="flex justify-between font-mono text-[10px] text-[var(--o3-ink-muted)] tabular-nums">
          <span>{fmt(progress)}</span>
          <span>-{fmt(Math.max(0, durationSec - progress))}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-2.5 flex items-center justify-center gap-5">
        <button
          type="button"
          aria-label="上一首"
          onClick={() => setProgress(0)}
          className="cursor-pointer rounded-full p-1.5 text-[var(--o3-ink)] hover:bg-black/[0.06] dark:hover:bg-white/[0.12]"
        >
          <SkipBack className="size-4 fill-current" />
        </button>
        <button
          type="button"
          aria-label={playing ? '暂停' : '播放'}
          onClick={() => setPlaying((p) => !p)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[var(--o3-ink)] text-[var(--o3-paper)] shadow-md transition-transform active:scale-92"
        >
          {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-[1px] fill-current" />}
        </button>
        <button
          type="button"
          aria-label="下一首"
          onClick={() => setProgress(Math.min(durationSec, progress + 30))}
          className="cursor-pointer rounded-full p-1.5 text-[var(--o3-ink)] hover:bg-black/[0.06] dark:hover:bg-white/[0.12]"
        >
          <SkipForward className="size-4 fill-current" />
        </button>
      </div>
    </GlassCard>
  )
}
