import { useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassAccordionItem {
  id: string
  title: ReactNode
  subtitle?: ReactNode
  icon?: ReactNode
  content: ReactNode
}

export interface GlassAccordionProps {
  items: GlassAccordionItem[]
  multiple?: boolean
  defaultOpenIds?: string[]
  className?: string
}

/**
 * GlassAccordion (Part) — stacked Liquid Glass tiles that part apart with rounded corners,
 * spring height expansion, and blur-to-clear content reveal when opened.
 */
export function GlassAccordion({
  items,
  multiple = false,
  defaultOpenIds = [],
  className,
}: GlassAccordionProps) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds)

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id)
      if (multiple) return isOpen ? prev.filter((x) => x !== id) : [...prev, id]
      return isOpen ? [] : [id]
    })
  }

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {items.map((item) => {
        const open = openIds.includes(item.id)
        return (
          <div
            key={item.id}
            data-glass-host={!reducedTransparency ? '' : undefined}
            className={cn(
              'relative isolate overflow-hidden rounded-[18px]',
              !reducedMotion && 'transition-[margin,transform,border-radius,box-shadow] duration-300 [transition-timing-function:cubic-bezier(0.22,1.18,0.36,1)]',
              open && 'my-1.5 rounded-[22px] shadow-[0_14px_34px_rgba(15,23,42,0.10)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.45)]',
              reducedTransparency
                ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)]'
                : 'o3-sheet-glass bg-white/82 dark:bg-[#1c1c1e]/72',
            )}
          >
            {!reducedTransparency && (
              <Only3GlassLayer material="clear" blur={6} swell={false} forceMaterial optics={ONLY3_OPTICS.card} svgRadius={open ? 22 : 18} />
            )}
            <button
              type="button"
              aria-expanded={open}
              onClick={() => toggle(item.id)}
              className="relative z-10 flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]"
            >
              {item.icon && (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--o3-accent-soft)] text-[var(--o3-accent)] [&_svg]:size-3.5">
                  {item.icon}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-semibold text-[var(--o3-ink)]">{item.title}</div>
                {item.subtitle && <div className="text-[11.5px] text-[var(--o3-ink-muted)]">{item.subtitle}</div>}
              </div>
              <ChevronDown
                className={cn(
                  'size-4 shrink-0 text-[var(--o3-ink-muted)]',
                  !reducedMotion && 'transition-transform duration-250 [transition-timing-function:cubic-bezier(0.22,1.18,0.36,1)]',
                  open && 'rotate-180 text-[var(--o3-accent)]',
                )}
              />
            </button>

            <div
              className={cn(
                'relative z-10 grid',
                !reducedMotion && 'transition-[grid-template-rows,opacity] duration-300 [transition-timing-function:cubic-bezier(0.22,1.12,0.36,1)]',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    'border-t border-[var(--o3-hairline)] px-4 py-3 text-[12.5px] leading-[1.6] text-[var(--o3-ink-muted)]',
                    !reducedMotion && 'transition-[filter,transform] duration-300',
                    open ? 'blur-0 translate-y-0' : 'blur-[4px] -translate-y-1',
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
