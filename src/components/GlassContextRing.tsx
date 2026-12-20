import { useState } from 'react'
import { TextSearch } from 'lucide-react'
import { GlassPopover } from './GlassPopover'
import { GlassSegments } from './GlassSegments'
import { cn } from '@/lib/cn'

export interface GlassContextRingProps {
  usedTokens: number
  capacityTokens: number
  extendedCapacity?: number
  usingExtended?: boolean
  onToggleExtended?: (extended: boolean) => void
  omittedTurns?: number
  className?: string
}

/**
 * GlassContextRing — AI4Paper's signature circular context-window meter.
 * Displays live token utilization and opens a glass popover with window sizing & compaction status.
 */
export function GlassContextRing({
  usedTokens,
  capacityTokens,
  extendedCapacity,
  usingExtended = false,
  onToggleExtended,
  omittedTurns = 0,
  className,
}: GlassContextRingProps) {
  const [open, setOpen] = useState(false)
  const effectiveCap = Math.max(1, usingExtended && extendedCapacity ? extendedCapacity : capacityTokens)
  const fraction = Math.min(1, Math.max(0, usedTokens / effectiveCap))
  const percent = Math.round(fraction * 100)
  const displayUsed = percent === 0 && fraction > 0 ? '<1' : String(percent)
  const remaining = percent === 0 && fraction > 0 ? '>99%' : `${100 - percent}%`
  const r = 6.2
  const circumference = 2 * Math.PI * r
  const strokeDashoffset = circumference * (1 - fraction)
  const color = fraction > 0.85 ? '#F59E0B' : 'var(--o3-accent)'

  return (
    <GlassPopover
      open={open}
      onOpenChange={setOpen}
      side="top"
      align="end"
      width={298}
      className={className}
      trigger={
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          title={`上下文窗口 · 已用 ${displayUsed}%`}
          aria-label={`上下文窗口 · 已用 ${displayUsed}%`}
          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full hover:bg-black/[0.06] dark:hover:bg-white/[0.1] outline-none focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]"
        >
          <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.3" />
            <circle
              cx="9"
              cy="9"
              r={r}
              fill="none"
              stroke={color}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 9 9)"
            />
          </svg>
        </button>
      }
    >
      <div className="flex flex-col gap-2.5 text-[12.5px]">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[var(--o3-ink)]">上下文窗口</span>
          <span className="text-[11.5px] text-[var(--o3-ink-muted)] tabular-nums">剩余 {remaining}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.1]">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${Math.max(2, percent)}%`, background: color }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[11.5px] text-[var(--o3-ink-muted)] tabular-nums">
          <span>{usedTokens.toLocaleString()} / {effectiveCap.toLocaleString()} tokens</span>
          <span>{displayUsed}%</span>
        </div>
        {extendedCapacity && extendedCapacity > capacityTokens && onToggleExtended && (
          <GlassSegments
            aria-label="上下文窗口大小"
            size="xs"
            value={usingExtended ? 'ext' : 'base'}
            onValueChange={(v) => onToggleExtended(v === 'ext')}
            options={[
              { value: 'base', label: `默认 ${Math.round(capacityTokens / 1000)}K` },
              { value: 'ext', label: `扩展 ${Math.round(extendedCapacity / 1000)}K` },
            ]}
            className="w-full justify-center"
          />
        )}
        <div className="h-px bg-black/[0.08] dark:bg-white/[0.1]" />
        {omittedTurns > 0 && (
          <div className="flex items-center gap-2 rounded-[10px] bg-[var(--o3-accent-soft)] px-2.5 py-1.5 text-[11.5px] text-[var(--o3-accent)]">
            <TextSearch className="size-3.5 shrink-0" />
            <span>已压缩 {omittedTurns} 轮，可按轮次或关键词找回</span>
          </div>
        )}
        <p className={cn('m-0 text-[11.5px] leading-[1.48] text-[var(--o3-ink-muted)]')}>
          按最近一次模型输入与输出计算，不累计历史请求。长对话自动压缩，完整消息保留在本机。
        </p>
      </div>
    </GlassPopover>
  )
}
