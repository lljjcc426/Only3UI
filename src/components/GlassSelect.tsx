import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSelectOption<T extends string> {
  value: T
  label: string
  hint?: string
  icon?: ReactNode
}

export interface GlassSelectProps<T extends string> {
  options: readonly GlassSelectOption<T>[]
  value: T
  onValueChange: (value: T) => void
  label?: string
  placeholder?: string
  className?: string
  width?: number | string
}

/**
 * GlassSelect (Stretch) — macOS-native glass select whose dropdown list springs open
 * beneath its trigger pill with blur-to-clear reveal and keyboard Escape handling.
 */
export function GlassSelect<T extends string>({
  options,
  value,
  onValueChange,
  label,
  placeholder = '请选择…',
  className,
  width = 210,
}: GlassSelectProps<T>) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const selected = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={cn('relative inline-flex flex-col gap-1', className)} style={{ width }}>
      {label && <span className="text-[11.5px] font-medium text-[var(--o3-ink-muted)]">{label}</span>}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        data-glass-host={!reducedTransparency ? '' : undefined}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'relative isolate flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-full px-3.5 text-left text-[13px] font-medium outline-none',
          'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
          !reducedMotion && 'transition-transform duration-150 active:scale-[0.98]',
          reducedTransparency
            ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] text-[var(--o3-ink)]'
            : 'o3-material-surface bg-white/78 text-[var(--o3-ink)] dark:bg-white/[0.1]',
        )}
      >
        {!reducedTransparency && (
          <Only3GlassLayer material="clear" blur={4} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={999} />
        )}
        <span className="relative z-10 flex min-w-0 items-center gap-2 truncate">
          {selected?.icon}
          <span className="truncate">{selected?.label ?? placeholder}</span>
        </span>
        <ChevronDown
          className={cn(
            'relative z-10 size-3.5 shrink-0 text-[var(--o3-ink-muted)]',
            !reducedMotion && 'transition-transform duration-200',
            open && 'rotate-180 text-[var(--o3-accent)]',
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={cn(
            'absolute top-[calc(100%+6px)] left-0 z-50 w-full min-w-[180px]',
            !reducedMotion && 'o3-rise',
          )}
        >
          <GlassCard preset="popover" radius={16} blur={14} className="p-1.5">
            <div className="flex flex-col gap-0.5">
              {options.map((opt) => {
                const active = opt.value === value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onValueChange(opt.value)
                      setOpen(false)
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-left text-[12.5px] transition-colors',
                      active
                        ? 'bg-[var(--o3-accent-soft)] font-semibold text-[var(--o3-accent)]'
                        : 'text-[var(--o3-ink)] hover:bg-[var(--o3-accent)] hover:text-white',
                    )}
                  >
                    <span className="flex w-4 shrink-0 items-center justify-center [&_svg]:size-3.5">
                      {active ? <Check /> : opt.icon}
                    </span>
                    <span className="flex-1 truncate">{opt.label}</span>
                    {opt.hint && <span className="text-[10.5px] opacity-65">{opt.hint}</span>}
                  </button>
                )
              })}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  )
}
