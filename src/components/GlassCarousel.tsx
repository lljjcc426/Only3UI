import type { ReactNode } from 'react'
import {
  GlassCarousel as UpstreamCarousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem as UpstreamCarouselItem,
  GlassCarouselPlay,
  GlassCarouselSlides,
} from '@/vendor/liquid-glass/glass-carousel'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassCarouselItem {
  id: string
  content: ReactNode
}

/**
 * GlassCarousel (Browse) — fused with bilalgursen/liquid-glass spring physics,
 * bent-glass depth-of-field edges, auto-play progress pill, and refractive dot bar.
 */
export function GlassCarousel({
  items,
  interval,
  slideSize = 'min(74cqw, 256px)',
  className,
}: {
  items: GlassCarouselItem[]
  interval?: number
  slideSize?: string
  className?: string
}) {
  const { reducedMotion } = useOnly3UI()

  return (
    <UpstreamCarousel
      aria-label="卡片轮播"
      interval={reducedMotion ? undefined : interval}
      slideSize={slideSize}
      defaultPage={Math.min(1, Math.max(0, items.length - 1))}
      className={cn('w-full', className)}
    >
      <GlassCarouselSlides bend={!reducedMotion} fade>
        {items.map((item) => (
          <UpstreamCarouselItem key={item.id}>{item.content}</UpstreamCarouselItem>
        ))}
      </GlassCarouselSlides>
      <GlassCarouselControls className="justify-center">
        {interval && !reducedMotion && <GlassCarouselPlay />}
        <GlassCarouselIndicators />
      </GlassCarouselControls>
    </UpstreamCarousel>
  )
}
