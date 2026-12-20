import { Fragment, type ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface BreadcrumbNode {
  id: string
  label: string
  icon?: ReactNode
  onClick?: () => void
}

/**
 * GlassBreadcrumb (Navigate) — Finder-style path bar housed inside a single frosted capsule.
 */
export function GlassBreadcrumb({ items, className }: { items: BreadcrumbNode[]; className?: string }) {
  return (
    <nav
      aria-label="路径导航"
      className={cn(
        'o3-material-surface inline-flex max-w-full items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px]',
        className,
      )}
    >
      {items.map((item, idx) => {
        const last = idx === items.length - 1
        return (
          <Fragment key={item.id}>
            <button
              type="button"
              disabled={last || !item.onClick}
              onClick={item.onClick}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 whitespace-nowrap transition-colors',
                last
                  ? 'cursor-default font-semibold text-[var(--o3-ink)]'
                  : 'cursor-pointer text-[var(--o3-ink-muted)] hover:bg-black/[0.05] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]',
              )}
            >
              {item.icon && <span className="flex items-center [&_svg]:size-3.5">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
            {!last && <ChevronRight className="size-3 shrink-0 text-[var(--o3-ink-subtle)]" aria-hidden="true" />}
          </Fragment>
        )
      })}
    </nav>
  )
}
