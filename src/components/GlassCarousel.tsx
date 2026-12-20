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
 * GlassCarousel (Browse) — Apple-native translucent card reel where flanking slides
 * sit gracefully beside the active card with clean depth scaling and edge fade.
 */
export function GlassCarousel({ items, className }: { items: GlassCarouselItem[]; className?: string }) {
  const { reducedMotion } = useOnly3UI()
  const [index, setIndex] = useState(0)
  const count = items.length
  const go = (delta: number) => setIndex((prev) => (prev + delta + count) % count)

  return (
    <div className={cn('relative flex w-full flex-col items-center gap-4', className)}>
      <div
        className="relative flex h-[156px] w-full items-center justify-center overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)',
        }}
      >
        {items.map((item, i) => {
          let diff = i - index
          if (diff > count / 2) diff -= count
          if (diff < -count / 2) diff += count
          const abs = Math.abs(diff)
          const visible = abs <= 1
          const scale = diff === 0 ? 1 : 0.85
          const opacity = diff === 0 ? 1 : 0.72
          const tx = diff * 252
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
                'absolute w-[238px] cursor-pointer select-none',
                !reducedMotion && 'transition-[transform,opacity] duration-350 [transition-timing-function:cubic-bezier(0.22,1.15,0.36,1)]',
                !visible && 'pointer-events-none',
              )}
            >
              {item.content}
            </div>
          )
        })}
      </div>

      {/* Controls row: refractive glass circles + frosted dot pill */}
      <div className="inline-flex items-center gap-2.5">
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
                i === index
                  ? 'w-5 bg-[var(--o3-accent)]'
                  : 'w-1.5 bg-black/22 hover:bg-black/40 dark:bg-white/28 dark:hover:bg-white/50',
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
