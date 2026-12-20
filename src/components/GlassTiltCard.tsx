import { useState, type ReactNode } from 'react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

/**
 * GlassTiltCard (Spatial) — Apple TV / visionOS-inspired 3D perspective frosted card
 * with cursor-tracked specular glass glare.
 */
export function GlassTiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const { reducedMotion } = useOnly3UI()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  return (
    <div style={{ perspective: 900 }} className={cn('inline-block', className)}>
      <div
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.02 : 1})`,
          transition: tilt.active ? 'transform 80ms linear' : 'transform 420ms cubic-bezier(0.22, 1.18, 0.36, 1)',
        }}
        className="o3-sheet-glass relative overflow-hidden rounded-[26px] border border-white/65 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.42), transparent 65%)`,
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
