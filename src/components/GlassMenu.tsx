import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type GlassMenuEntry =
  | { type: 'separator'; id: string }
  | { type: 'label'; id: string; text: string }
  | {
      type?: 'item'
      id: string
      label: string
      icon?: ReactNode
      shortcut?: string
      checked?: boolean
      destructive?: boolean
      disabled?: boolean
      hint?: string
      onSelect: () => void
      submenu?: boolean
    }

export interface GlassMenuProps {
  trigger: (open: boolean, toggle: () => void) => ReactNode
  items: GlassMenuEntry[]
  align?: 'start' | 'end'
  side?: 'top' | 'bottom'
  width?: number
  className?: string
}

/**
 * GlassMenu (Grow / Open) — macOS-native Liquid Glass dropdown menu with sections,
 * checkmarks, shortcut glyphs, destructive tinting, and keyboard navigation.
 */
export function GlassMenu({
  trigger,
  items,
  align = 'end',
  side = 'bottom',
  width = 224,
  className,
}: GlassMenuProps) {
  const { reducedMotion } = useOnly3UI()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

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

  const sideClass = side === 'top' ? 'bottom-[calc(100%+6px)]' : 'top-[calc(100%+6px)]'
  const alignClass = align === 'start' ? 'left-0' : 'right-0'

  return (
    <div ref={rootRef} className={cn('relative inline-flex', className)}>
      {trigger(open, () => setOpen((o) => !o))}
      {open && (
        <div
          role="menu"
          className={cn('absolute z-50', sideClass, alignClass, !reducedMotion && 'o3-rise')}
          style={{ width }}
        >
          <GlassCard preset="popover" radius={16} blur={12} className="p-1.5">
            <GlassMenuList items={items} onClose={() => setOpen(false)} />
          </GlassCard>
        </div>
      )}
    </div>
  )
}

export function GlassMenuList({ items, onClose }: { items: GlassMenuEntry[]; onClose: () => void }) {
  return (
    <div className="flex flex-col gap-[1px]">
      {items.map((entry) => {
        if (entry.type === 'separator') {
          return <div key={entry.id} role="separator" className="mx-2 my-1 h-px bg-black/[0.09] dark:bg-white/[0.11]" />
        }
        if (entry.type === 'label') {
          return (
            <div key={entry.id} className="px-2.5 pt-1.5 pb-0.5 text-[10.5px] font-semibold tracking-wide text-[var(--o3-ink-muted)]">
              {entry.text}
            </div>
          )
        }
        return (
          <button
            key={entry.id}
            type="button"
            role="menuitem"
            disabled={entry.disabled}
            onClick={() => {
              if (entry.disabled) return
              entry.onSelect()
              onClose()
            }}
            className={cn(
              'group flex w-full cursor-pointer items-center gap-2 rounded-[10px] px-2.5 py-[6.5px] text-left text-[12.5px] outline-none',
              'disabled:cursor-not-allowed disabled:opacity-40',
              entry.destructive
                ? 'text-red-600 hover:bg-red-500/12 dark:text-red-400 dark:hover:bg-red-500/18'
                : 'text-[var(--o3-ink)] hover:bg-[var(--o3-accent)] hover:text-white',
              'focus-visible:bg-[var(--o3-accent)] focus-visible:text-white',
            )}
          >
            <span className="flex w-4 shrink-0 items-center justify-center opacity-85 group-hover:opacity-100 [&_svg]:size-3.5">
              {entry.checked ? <Check aria-hidden="true" /> : entry.icon}
            </span>
            <span className="min-w-0 flex-1 truncate">{entry.label}</span>
            {entry.hint && (
              <span className="text-[10.5px] opacity-60 group-hover:opacity-85">{entry.hint}</span>
            )}
            {entry.shortcut && (
              <kbd className="font-mono text-[10.5px] opacity-55 group-hover:opacity-90">{entry.shortcut}</kbd>
            )}
            {entry.submenu && <ChevronRight className="size-3 opacity-60" />}
          </button>
        )
      })}
    </div>
  )
}
