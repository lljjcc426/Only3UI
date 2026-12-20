import { useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import {
  GlassAccordion as UpstreamAccordion,
  GlassAccordionContent as UpstreamAccordionContent,
  GlassAccordionItem as UpstreamAccordionItem,
  GlassAccordionTrigger as UpstreamAccordionTrigger,
  type GlassAccordionVariant,
} from '@/vendor/liquid-glass/glass-accordion'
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
  variant?: GlassAccordionVariant
  className?: string
}

/**
 * GlassAccordion (Part) — fused with bilalgursen/liquid-glass WebGL2 parting tiles
 * and blur-to-clear expansion physics, styled with Only3UI Apple tokens & solid fallback.
 */
export function GlassAccordion({
  items,
  multiple = false,
  defaultOpenIds = [],
  variant = 'tiles',
  className,
}: GlassAccordionProps) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [fallbackOpen, setFallbackOpen] = useState<string[]>(defaultOpenIds)

  if (reducedTransparency) {
    const toggle = (id: string) =>
      setFallbackOpen((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : multiple ? [...prev, id] : [id],
      )
    return (
      <div className={cn('flex w-full flex-col gap-1.5', className)}>
        {items.map((item) => {
          const open = fallbackOpen.includes(item.id)
          return (
            <div key={item.id} className="overflow-hidden rounded-[18px] border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)]">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggle(item.id)}
                className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]"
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
                <ChevronDown className={cn('size-4 shrink-0 text-[var(--o3-ink-muted)]', open && 'rotate-180 text-[var(--o3-accent)]')} />
              </button>
              {open && (
                <div className="border-t border-[var(--o3-hairline)] px-4 py-3 text-[12.5px] leading-[1.6] text-[var(--o3-ink-muted)]">
                  {item.content}
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <UpstreamAccordion
      variant={variant}
      multiple={multiple}
      defaultValue={defaultOpenIds}
      tint={0.78}
      tempo={reducedMotion ? 'quick' : undefined}
      className={cn('w-full', className)}
    >
      {items.map((item) => (
        <UpstreamAccordionItem key={item.id} value={item.id}>
          <UpstreamAccordionTrigger className="text-[13.5px] text-[var(--o3-ink)]">
            <span className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
              {item.icon && (
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--o3-accent-soft)] text-[var(--o3-accent)] [&_svg]:size-3.5">
                  {item.icon}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-[var(--o3-ink)]">{item.title}</span>
                {item.subtitle && (
                  <span className="block truncate text-[11.5px] font-normal text-[var(--o3-ink-muted)]">
                    {item.subtitle}
                  </span>
                )}
              </span>
            </span>
          </UpstreamAccordionTrigger>
          <UpstreamAccordionContent className="text-[12.5px] leading-[1.6] text-[var(--o3-ink-muted)]">
            {item.content}
          </UpstreamAccordionContent>
        </UpstreamAccordionItem>
      ))}
    </UpstreamAccordion>
  )
}
