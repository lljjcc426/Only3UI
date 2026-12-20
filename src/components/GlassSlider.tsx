import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { drawTrack, scaleOptics } from '@/core/controls/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from '@/core/controls/physics'
import { useGlassCanvas } from '@/core/controls/useGlassCanvas'
import { GlassCounter } from '@/core/glass-counter'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSliderProps {
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  label?: string
  unit?: string
  formatValue?: (val: number) => string
  disabled?: boolean
  className?: string
}

const PAD_X = 24
const PAD_Y = 20
const TRACK_H = 8
const REST_W = 30
const REST_H = 19
const LENS_W = 46
const LENS_H = 32

/**
 * GlassSlider (Slide) — continuous macOS range control whose thumb swells into a
 * clear refracting WebGL2 lens while dragged, paired with a rolling drum counter.
 */
export function GlassSlider({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
  unit = '',
  formatValue,
  disabled = false,
  className,
}: GlassSliderProps) {
  const { engine, reducedTransparency, reducedMotion } = useOnly3UI()
  const useWebGL = engine === 'webgl' && !reducedTransparency
  const trackRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(200)
  const pressRef = useRef<Spring>({ x: 0, v: 0 })
  const draggingRef = useRef(false)
  const ratio = max > min ? saturate((value - min) / (max - min)) : 0
  const ratioRef = useRef(ratio)
  ratioRef.current = ratio

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const next = Math.round(entries[0]?.contentRect.width ?? 200)
      if (next > 0) setWidth(next)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { canvasRef, invalidate } = useGlassCanvas({
    width: width + PAD_X * 2,
    height: 36 + PAD_Y * 2,
    unit: 1,
    step: (dt, rm) => {
      if (rm || reducedMotion) {
        pressRef.current.x = draggingRef.current ? 1 : 0
        pressRef.current.v = 0
        return false
      }
      return stepSpring(pressRef.current, draggingRef.current ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
    },
    draw: (bg, _fg, tokens) => {
      const cy = PAD_Y + 18
      const usable = Math.max(10, width - REST_W)
      const cx = PAD_X + REST_W / 2 + usable * ratioRef.current
      drawTrack(bg, {
        x: PAD_X,
        y: cy,
        length: width,
        height: TRACK_H,
        fillEnd: cx,
        track: tokens.track,
        accent: '#007AFF',
        fillOpacity: 1,
      })
      const lens = pressedLens(
        pressRef.current.x,
        { w: REST_W, h: REST_H },
        { w: LENS_W, h: LENS_H },
        0.92,
        scaleOptics(sliderOptics, 0.34),
      )
      return {
        ...lens,
        x: cx,
        y: cy,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
      }
    },
  })

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return
    const t = saturate((clientX - rect.left) / rect.width)
    const raw = min + t * (max - min)
    const snapped = Math.round(raw / step) * step
    const clamped = Math.max(min, Math.min(max, Number(snapped.toFixed(4))))
    onChange(clamped)
    invalidate()
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    e.currentTarget.releasePointerCapture(e.pointerId)
    invalidate()
  }

  return (
    <div className={cn('flex flex-col gap-1.5 select-none', disabled && 'opacity-45', className)}>
      {(label || unit !== undefined) && (
        <div className="flex items-center justify-between text-[12px]">
          {label && <span className="font-medium text-[var(--o3-ink)]">{label}</span>}
          <span className="inline-flex items-baseline gap-0.5 font-mono text-[11.5px] font-medium text-[var(--o3-ink-muted)] tabular-nums">
            {formatValue ? (
              formatValue(value)
            ) : (
              <>
                <GlassCounter value={value} follow />
                {unit && <span>{unit}</span>}
              </>
            )}
          </span>
        </div>
      )}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label ?? '滑块'}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (disabled) return
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault()
            onChange(Math.min(max, Number((value + step).toFixed(4))))
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault()
            onChange(Math.max(min, Number((value - step).toFixed(4))))
          }
        }}
        className="relative flex h-9 cursor-pointer items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]"
      >
        {useWebGL ? (
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute"
            style={{
              left: -PAD_X,
              top: -PAD_Y,
              width: width + PAD_X * 2,
              height: 36 + PAD_Y * 2,
            }}
          />
        ) : (
          <div className="relative h-2 w-full rounded-full bg-black/[0.12] dark:bg-white/[0.16]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[var(--o3-accent)]"
              style={{ width: `${ratio * 100}%` }}
            />
            <span
              className="absolute top-1/2 h-[18px] w-[26px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] dark:border-white/25"
              style={{ left: `${ratio * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
