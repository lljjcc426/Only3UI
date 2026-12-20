import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { CornerDownLeft, Search } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface CommandItem {
  id: string
  group: string
  label: string
  hint?: string
  shortcut?: string
  icon?: ReactNode
  onSelect: () => void
}

/**
 * GlassCommandPalette (Command) — Spotlight / macOS floating command launcher
 * with live search, keyboard arrow selection, and grouped results.
 */
export function GlassCommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = '搜索命令、组件或操作…',
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: CommandItem[]
  placeholder?: string
}) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((it) => `${it.label} ${it.group} ${it.hint ?? ''}`.toLowerCase().includes(q))
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) => Math.max(0, i - 1))
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].onSelect()
        onOpenChange(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, filtered, activeIdx, onOpenChange])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[14vh]" role="dialog" aria-modal="true" aria-label="命令面板">
      <div
        className={cn('absolute inset-0 bg-black/20 dark:bg-black/52', !reducedTransparency && 'backdrop-blur-[5px]')}
        onClick={() => onOpenChange(false)}
      />
      <div className={cn('relative z-10 w-full max-w-[540px]', !reducedMotion && 'o3-rise')}>
        <GlassCard preset="popover" forceMaterial radius={22} className="overflow-hidden">
          <div className="flex items-center gap-2.5 border-b border-[var(--o3-hairline)] px-4 py-3.5">
            <Search className="size-4.5 shrink-0 text-[var(--o3-ink-muted)]" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIdx(0)
              }}
              placeholder={placeholder}
              className="flex-1 bg-transparent text-[15px] text-[var(--o3-ink)] placeholder:text-[var(--o3-ink-subtle)] outline-none"
            />
            <kbd className="rounded-[6px] border border-[var(--o3-hairline)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--o3-ink-muted)]">
              ESC
            </kbd>
          </div>
          <div className="o3-scroll max-h-[300px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-[12.5px] text-[var(--o3-ink-subtle)]">未找到匹配项</div>
            ) : (
              filtered.map((item, idx) => {
                const active = idx === activeIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      item.onSelect()
                      onOpenChange(false)
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-2.5 rounded-[12px] px-3 py-2 text-left text-[13px] transition-colors',
                      active
                        ? 'bg-[var(--o3-accent)] text-white'
                        : 'text-[var(--o3-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.08]',
                    )}
                  >
                    <span className={cn('flex w-4.5 shrink-0 items-center justify-center [&_svg]:size-4', !active && 'text-[var(--o3-ink-muted)]')}>
                      {item.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
                    {item.hint && <span className={cn('text-[11px]', active ? 'text-white/80' : 'text-[var(--o3-ink-subtle)]')}>{item.hint}</span>}
                    {item.shortcut ? (
                      <kbd className={cn('font-mono text-[10.5px]', active ? 'text-white/90' : 'text-[var(--o3-ink-muted)]')}>
                        {item.shortcut}
                      </kbd>
                    ) : active ? (
                      <CornerDownLeft className="size-3.5 opacity-80" />
                    ) : null}
                  </button>
                )
              })
            )}
          </div>
          <div className="flex items-center justify-between border-t border-[var(--o3-hairline)] bg-black/[0.025] px-4 py-2 text-[10.5px] text-[var(--o3-ink-muted)] dark:bg-white/[0.03]">
            <span>↑↓ 选择 · ↵ 执行 · ESC 关闭</span>
            <span className="font-mono">{filtered.length} 项</span>
          </div>
        </GlassCard>
      </div>
    </div>,
    document.body,
  )
}
