import { useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { GlassButton } from './GlassButton'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassCarouselItem {
  id: string
  content: ReactNode
}

/**
 * GlassCarousel (Browse) — frosted card reel whose active card stands forward while
 * neighboring slides gracefully scale down and fade toward the edges.
 */
export function GlassCarousel({ items, className }: { items: GlassCarouselItem[]; className?: string }) {
  const { reducedMotion } = useOnly3UI()
  const [index, setIndex] = useState(0)
  const count = items.length
  const go = (delta: number) => setIndex((prev) => (prev + delta + count) % count)

  return (
    <div className={cn('relative flex w-full flex-col items-center gap-3.5', className)}>
      <div
        className="relative flex h-[170px] w-full items-center justify-center overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
        }}
      >
        {items.map((item, i) => {
          let diff = i - index
          if (diff > count / 2) diff -= count
          if (diff < -count / 2) diff += count
          const abs = Math.abs(diff)
          const visible = abs <= 2
          const scale = diff === 0 ? 1 : abs === 1 ? 0.84 : 0.7
          const opacity = diff === 0 ? 1 : abs === 1 ? 0.56 : 0.16
          const tx = diff * 190
          return (
            <div
              key={item.id}
              onClick={() => setIndex(i)}
              style={{
                transform: `translateX(${tx}px) scale(${scale})`,
                opacity: visible ? opacity : 0,
                zIndex: 10 - abs,
              }}
              className={cn(
                'absolute w-[240px] cursor-pointer select-none',
                !reducedMotion && 'transition-[transform,opacity] duration-350 [transition-timing-function:cubic-bezier(0.22,1.15,0.36,1)]',
                !visible && 'pointer-events-none',
              )}
            >
              {item.content}
            </div>
          )
        })}
      </div>

      {/* Controls row: Glass pills + dot progress indicator */}
      <div className="inline-flex items-center gap-2">
        <GlassButton variant="clear" size="icon-sm" aria-label="上一张" onClick={() => go(-1)}>
          <ChevronLeft />
        </GlassButton>
        <div className="o3-material-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`跳转到第 ${i + 1} 张`}
              onClick={() => setIndex(i)}
              className={cn(
                'h-1.5 cursor-pointer rounded-full',
                !reducedMotion && 'transition-all duration-250',
                i === index ? 'w-5 bg-[var(--o3-accent)]' : 'w-1.5 bg-black/20 hover:bg-black/35 dark:bg-white/25 dark:hover:bg-white/45',
              )}
            />
          ))}
        </div>
        <GlassButton variant="clear" size="icon-sm" aria-label="下一张" onClick={() => go(1)}>
          <ChevronRight />
        </GlassButton>
      </div>
    </div>
  )
}
