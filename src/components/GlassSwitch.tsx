import { useRef, type PointerEvent } from 'react'
import { drawTrack, scaleOptics } from '@/core/controls/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from '@/core/controls/physics'
import { useGlassCanvas } from '@/core/controls/useGlassCanvas'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  className?: string
  id?: string
}

const PAD = 18
const W = 64
const H = 28
const TRACK_PAD = 2
const REST_W = 38
const REST_H = 24
const LENS_W = 54
const LENS_H = 38

/**
 * GlassSwitch (Flip) — Apple-native toggle switch whose knob swells into a clear
 * refracting WebGL2 glass lens as it glides across the track.
 */
export function GlassSwitch({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  className,
  id,
}: GlassSwitchProps) {
  const { engine, reducedTransparency, reducedMotion } = useOnly3UI()
  const useWebGL = engine === 'webgl' && !reducedTransparency

  const anim = useRef<{
    pos: Spring
    press: Spring
    dragging: boolean
    moved: boolean
    startX: number
  }>({
    pos: { x: checked ? 1 : 0, v: 0 },
    press: { x: 0, v: 0 },
    dragging: false,
    moved: false,
    startX: 0,
  })
  const checkedRef = useRef(checked)
  checkedRef.current = checked

  const { canvasRef, invalidate } = useGlassCanvas({
    width: W + PAD * 2,
    height: H + PAD * 2,
    unit: 1,
    step: (dt, rm) => {
      const a = anim.current
      const motionOff = rm || reducedMotion
      if (motionOff) {
        a.pos.x = checkedRef.current ? 1 : 0
        a.pos.v = 0
        a.press.x = 0
        a.press.v = 0
        return false
      }
      const targetPos = a.dragging ? a.pos.x : checkedRef.current ? 1 : 0
      const targetPress = a.dragging ? 1 : 0
      const m1 = a.dragging ? false : stepSpring(a.pos, targetPos, 18, 0.72, dt)
      const m2 = stepSpring(a.press, targetPress, PRESS.omega, PRESS.zeta, dt)
      return m1 || m2
    },
    draw: (bg, _fg, tokens) => {
      const a = anim.current
      const cy = PAD + H / 2
      const t = saturate(a.pos.x)
      const minX = PAD + TRACK_PAD + REST_W / 2
      const maxX = PAD + W - TRACK_PAD - REST_W / 2
      const cx = minX + (maxX - minX) * t
      drawTrack(bg, {
        x: PAD,
        y: cy,
        length: W,
        height: H,
        fillEnd: PAD + H + (W - H) * t,
        track: tokens.track,
        accent: '#007AFF',
        fillOpacity: t,
      })
      const lens = pressedLens(
        a.press.x,
        { w: REST_W, h: REST_H },
        { w: LENS_W, h: LENS_H },
        1,
        scaleOptics(sliderOptics, H / 72),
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

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled) return
    const a = anim.current
    a.dragging = true
    a.moved = false
    a.startX = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
    invalidate()
  }

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const a = anim.current
    if (!a.dragging) return
    const dx = e.clientX - a.startX
    if (Math.abs(dx) > 4) a.moved = true
    if (a.moved) {
      const base = checkedRef.current ? 1 : 0
      a.pos.x = saturate(base + dx / (W - REST_W - TRACK_PAD * 2))
      invalidate()
    }
  }

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const a = anim.current
    if (!a.dragging) return
    a.dragging = false
    if (a.moved) {
      onCheckedChange(a.pos.x > 0.5)
    } else {
      onCheckedChange(!checkedRef.current)
    }
    e.currentTarget.releasePointerCapture(e.pointerId)
    invalidate()
  }

  const control = (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={(e) => {
        if (e.detail === 0 && !disabled) onCheckedChange(!checked)
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        anim.current.dragging = false
        invalidate()
      }}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center rounded-full outline-none',
        'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)] focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-45',
        !useWebGL &&
          cn(
            'h-[26px] w-[46px] p-[2px]',
            !reducedMotion && 'transition-colors duration-200',
            checked ? 'bg-[var(--o3-accent)]' : 'bg-black/[0.14] dark:bg-white/[0.18]',
          ),
        useWebGL && 'h-[28px] w-[64px]',
      )}
    >
      {useWebGL ? (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute"
          style={{ left: -PAD, top: -PAD, width: W + PAD * 2, height: H + PAD * 2 }}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'block size-[22px] rounded-full bg-white shadow-[0_1.5px_4px_rgba(0,0,0,0.22)]',
            !reducedMotion && 'transition-transform duration-200 [transition-timing-function:cubic-bezier(0.22,1.25,0.36,1)]',
            checked ? 'translate-x-[20px]' : 'translate-x-0',
          )}
        />
      )}
    </button>
  )

  if (!label) return control
  return (
    <label className={cn('inline-flex cursor-pointer items-center gap-2.5 select-none', disabled && 'opacity-50', className)}>
      {control}
      <span className="text-[13px] font-medium text-[var(--o3-ink)]">{label}</span>
    </label>
  )
}
