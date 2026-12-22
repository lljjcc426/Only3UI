import { useEffect, useRef } from 'react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type ParticleOrbState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'done' | 'error'
export type ParticleOrbTone = 'ice' | 'cyan' | 'teal' | 'gold'

export interface GlassParticleOrbProps {
  /** Operational state — automatically shifts palette and motion choreography. */
  state?: ParticleOrbState
  /** Default resting palette (defaults to deep-sea ice blue `ice`). */
  tone?: ParticleOrbTone
  /** Rendered diameter in CSS px. Automatically scales particle density and ring detail. */
  size?: number
  /** Show sparse holographic neighbor lines on the primary shell. */
  showLines?: boolean
  /** Optional external audio amplitude (0..1) used during listening / speaking states. */
  audioLevel?: number
  /** Enable pointer parallax tilt and click shockwave ripple. */
  interactive?: boolean
  /** Override automatic theme adaptation ('auto' reads Only3UI resolvedTheme). */
  surface?: 'auto' | 'dark' | 'light'
  /** Show the crisp checkmark overlay in the `done` state. */
  showCheck?: boolean
  onClick?: () => void
  className?: string
  'aria-label'?: string
}

interface ShellPoint {
  x: number
  y: number
  z: number
  lat: number
  lon: number
  size: number
  seed: number
}

interface PaletteSpec {
  primary: [number, number, number]
  bright: [number, number, number]
  deep: [number, number, number]
}

// Precomputed deterministic 4-shell particle geometry (620 pts total)
function makeShell(count: number, radius: number, seedOffset = 0): ShellPoint[] {
  const pts: ShellPoint[] = []
  const ga = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = ga * i + seedOffset
    pts.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
      lat: y,
      lon: theta,
      size: 0.65 + (((i * 37 + 13) % 100) / 100) * 1.15,
      seed: ((i * 1.6180339 + seedOffset) % 1 + 1) % 1,
    })
  }
  return pts
}

function makeEquatorial(count: number, radius: number): ShellPoint[] {
  const pts: ShellPoint[] = []
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const jitterY = Math.sin(i * 11.3) * 0.032
    const rr = radius + Math.cos(i * 7.7) * 0.035
    pts.push({
      x: Math.cos(a) * rr,
      y: jitterY,
      z: Math.sin(a) * rr,
      lat: jitterY,
      lon: a,
      size: i % 5 === 0 ? 1.55 : 0.75,
      seed: (i * 0.317) % 1,
    })
  }
  return pts
}

const CORE_PTS = makeShell(110, 0.34, 1.1)
const SHELL_PTS = makeShell(280, 0.96, 0.0)
const RING_PTS = makeEquatorial(140, 1.17)
const DUST_PTS = makeShell(90, 1.24, 2.7).map((p) => {
  const mult = 0.88 + p.seed * 0.28
  return { ...p, x: p.x * mult, y: p.y * mult, z: p.z * mult, size: 0.45 + p.seed * 0.65 }
})

const EDGES: Array<[number, number]> = []
for (let i = 0; i < SHELL_PTS.length; i++) {
  let n = 0
  for (let j = i + 1; j < SHELL_PTS.length && n < 2; j++) {
    const dx = SHELL_PTS[i].x - SHELL_PTS[j].x
    const dy = SHELL_PTS[i].y - SHELL_PTS[j].y
    const dz = SHELL_PTS[i].z - SHELL_PTS[j].z
    if (dx * dx + dy * dy + dz * dz < 0.105) {
      EDGES.push([i, j])
      n++
    }
  }
}

const BASE_TONES: Record<ParticleOrbTone, { dark: PaletteSpec; light: PaletteSpec }> = {
  ice: {
    dark: { primary: [48, 148, 255], bright: [216, 236, 255], deep: [28, 72, 178] },
    light: { primary: [0, 96, 220], bright: [18, 48, 130], deep: [64, 132, 240] },
  },
  cyan: {
    dark: { primary: [56, 189, 248], bright: [224, 248, 255], deep: [12, 108, 198] },
    light: { primary: [0, 122, 255], bright: [14, 72, 165], deep: [56, 152, 224] },
  },
  teal: {
    dark: { primary: [45, 212, 191], bright: [220, 255, 248], deep: [15, 118, 130] },
    light: { primary: [13, 148, 136], bright: [15, 92, 92], deep: [48, 176, 199] },
  },
  gold: {
    dark: { primary: [255, 184, 48], bright: [255, 236, 178], deep: [196, 118, 12] },
    light: { primary: [217, 119, 6], bright: [146, 64, 14], deep: [245, 158, 11] },
  },
}

const STATE_PARAMS: Record<
  ParticleOrbState,
  { speed: number; amp: number; core: number; scanSpeed: number; jitter: number; palette?: { dark: PaletteSpec; light: PaletteSpec } }
> = {
  idle: { speed: 0.45, amp: 0.025, core: 1.0, scanSpeed: 0.55, jitter: 0 },
  listening: {
    speed: 0.92,
    amp: 0.088,
    core: 1.15,
    scanSpeed: 1.15,
    jitter: 0,
    palette: {
      dark: { primary: [56, 189, 248], bright: [224, 248, 255], deep: [10, 132, 255] },
      light: { primary: [0, 122, 255], bright: [14, 72, 165], deep: [48, 176, 199] },
    },
  },
  thinking: {
    speed: 2.05,
    amp: 0.055,
    core: 0.78,
    scanSpeed: 2.4,
    jitter: 0.012,
    palette: {
      dark: { primary: [110, 128, 255], bright: [226, 232, 255], deep: [67, 56, 202] },
      light: { primary: [79, 70, 229], bright: [49, 46, 129], deep: [0, 122, 255] },
    },
  },
  speaking: {
    speed: 1.35,
    amp: 0.165,
    core: 1.24,
    scanSpeed: 1.5,
    jitter: 0.008,
    palette: {
      dark: { primary: [82, 210, 255], bright: [236, 252, 255], deep: [30, 118, 240] },
      light: { primary: [0, 114, 235], bright: [12, 62, 148], deep: [48, 176, 199] },
    },
  },
  done: {
    speed: 0.55,
    amp: 0.012,
    core: 0.96,
    scanSpeed: 0.6,
    jitter: 0,
    palette: {
      dark: { primary: [52, 211, 118], bright: [208, 255, 224], deep: [20, 148, 86] },
      light: { primary: [22, 163, 74], bright: [15, 118, 56], deep: [16, 132, 68] },
    },
  },
  error: {
    speed: 1.5,
    amp: 0.07,
    core: 1.08,
    scanSpeed: 2.6,
    jitter: 0.095,
    palette: {
      dark: { primary: [255, 82, 72], bright: [255, 216, 212], deep: [192, 42, 36] },
      light: { primary: [220, 38, 38], bright: [153, 27, 27], deep: [185, 28, 28] },
    },
  },
}

const spriteCache = new Map<string, HTMLCanvasElement>()
function getGlowSprite(rgb: [number, number, number], isLight: boolean): HTMLCanvasElement {
  const key = `${rgb[0]},${rgb[1]},${rgb[2]}-${isLight ? 'L' : 'D'}`
  const existing = spriteCache.get(key)
  if (existing) return existing
  const cv = document.createElement('canvas')
  cv.width = 48
  cv.height = 48
  const g = cv.getContext('2d')
  if (g) {
    const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24)
    if (isLight) {
      grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`)
      grad.addColorStop(0.28, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.65)`)
      grad.addColorStop(0.65, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.10)`)
      grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`)
    } else {
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.22, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.95)`)
      grad.addColorStop(0.55, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.25)`)
      grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`)
    }
    g.fillStyle = grad
    g.fillRect(0, 0, 48, 48)
  }
  spriteCache.set(key, cv)
  return cv
}

function rgba(rgb: [number, number, number], a: number) {
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a))})`
}

function rot3(p: { x: number; y: number; z: number }, ay: number, ax: number) {
  const cy = Math.cos(ay)
  const sy = Math.sin(ay)
  const x1 = p.x * cy - p.z * sy
  const z1 = p.x * sy + p.z * cy
  const cx = Math.cos(ax)
  const sx = Math.sin(ax)
  return { x: x1, y: p.y * cx - z1 * sx, z: p.y * sx + z1 * cx }
}

function drawGimbal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tilt: number,
  angle: number,
  rgb: [number, number, number],
  lightMode: boolean,
  detailed: boolean,
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(tilt)

  ctx.strokeStyle = rgba(rgb, lightMode ? 0.16 : 0.22)
  ctx.lineWidth = detailed ? 1.0 : 0.75
  ctx.beginPath()
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
  ctx.stroke()

  const segs = detailed ? 3 : 2
  for (let i = 0; i < segs; i++) {
    const start = angle + (i * Math.PI * 2) / segs
    ctx.strokeStyle = rgba(rgb, lightMode ? 0.55 : 0.74)
    ctx.lineWidth = detailed ? 2.0 : 1.25
    ctx.beginPath()
    ctx.ellipse(0, 0, rx, ry, 0, start, start + 0.72)
    ctx.stroke()
  }

  if (detailed) {
    const ticks = 48
    ctx.lineWidth = 0.9
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2 - angle * 0.4
      const major = i % 6 === 0
      const inner = major ? 0.93 : 0.97
      const outer = major ? 1.06 : 1.02
      ctx.strokeStyle = rgba(rgb, major ? (lightMode ? 0.48 : 0.56) : lightMode ? 0.20 : 0.24)
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * rx * inner, Math.sin(a) * ry * inner)
      ctx.lineTo(Math.cos(a) * rx * outer, Math.sin(a) * ry * outer)
      ctx.stroke()
    }
  }
  ctx.restore()
}

/**
 * GlassParticleOrb — JARVIS-inspired 3D Fibonacci particle core with 4 structural shells
 * (nucleus, primary shell, equatorial data ring, atmospheric dust), HUD gimbal ticks,
 * latitude scan wave, state-driven color/motion choreography, pointer tilt, and click pulse.
 */
export function GlassParticleOrb({
  state = 'idle',
  tone = 'ice',
  size = 180,
  showLines = true,
  audioLevel,
  interactive = true,
  surface = 'auto',
  showCheck = true,
  onClick,
  className,
  'aria-label': ariaLabel = 'AI 粒子球状态指示器',
}: GlassParticleOrbProps) {
  const { resolvedTheme, reducedMotion, reducedTransparency } = useOnly3UI()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lightMode = surface === 'auto' ? resolvedTheme === 'light' : surface === 'light'

  const refs = useRef({
    state,
    tone,
    showLines,
    audioLevel,
    lightMode,
    reducedMotion,
    t: 0,
    sAmp: STATE_PARAMS[state].amp,
    sSpeed: STATE_PARAMS[state].speed,
    sCore: STATE_PARAMS[state].core,
    sJitter: STATE_PARAMS[state].jitter,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    shockwave: -1,
    shakeT: 0,
    prevState: state,
  })

  // Keep latest props available without restarting rAF loop
  if (refs.current.prevState !== state) {
    if (state === 'error') refs.current.shakeT = 0
    if (state === 'done' || state === 'listening') refs.current.shockwave = 0
    refs.current.prevState = state
  }
  refs.current.state = state
  refs.current.tone = tone
  refs.current.showLines = showLines
  refs.current.audioLevel = audioLevel
  refs.current.lightMode = lightMode
  refs.current.reducedMotion = reducedMotion

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.width = Math.round(size * dpr)
    cv.height = Math.round(size * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const detailed = size >= 96
    const medium = size >= 40
    let rafId = 0

    const draw = () => {
      const r = refs.current
      const st = STATE_PARAMS[r.state]
      const targetAmp = r.audioLevel !== undefined ? Math.max(0.02, r.audioLevel * 0.24) : st.amp
      r.sAmp += (targetAmp - r.sAmp) * 0.09
      r.sSpeed += (st.speed - r.sSpeed) * 0.08
      r.sCore += (st.core - r.sCore) * 0.08
      r.sJitter += (st.jitter - r.sJitter) * 0.1
      r.tiltX += (r.targetTiltX - r.tiltX) * 0.09
      r.tiltY += (r.targetTiltY - r.tiltY) * 0.09

      if (!r.reducedMotion) {
        r.t += 0.016 * r.sSpeed
        r.shakeT += 0.04
        if (r.shockwave >= 0) {
          r.shockwave += 0.026
          if (r.shockwave > 1) r.shockwave = -1
        }
      }

      const palSet = st.palette ?? BASE_TONES[r.tone]
      const pal = r.lightMode ? palSet.light : palSet.dark

      ctx.clearRect(0, 0, size, size)
      const shakeX =
        r.state === 'error' && !r.reducedMotion
          ? Math.sin(r.shakeT * 30) * Math.exp(-r.shakeT * 1.35) * (size * 0.024)
          : 0
      const cx = size / 2 + shakeX
      const cy = size / 2
      const scale = size * 0.305
      const fov = 3.2

      const glowMain = getGlowSprite(pal.primary, r.lightMode)
      const glowBright = getGlowSprite(pal.bright, r.lightMode)

      // Atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.62)
      halo.addColorStop(0, rgba(pal.primary, r.lightMode ? 0.16 : 0.36))
      halo.addColorStop(0.42, rgba(pal.deep, r.lightMode ? 0.08 : 0.16))
      halo.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, scale * 1.62, 0, Math.PI * 2)
      ctx.fill()

      if (detailed) {
        if (!r.reducedMotion) {
          const pulseProg = (r.t * 0.55) % 1
          const pulseAlpha = (r.state === 'listening' ? 0.48 : 0.18) * (1 - pulseProg)
          ctx.strokeStyle = rgba(pal.primary, pulseAlpha)
          ctx.lineWidth = r.state === 'listening' ? 1.8 : 1.0
          ctx.beginPath()
          ctx.arc(cx, cy, scale * (1.18 + pulseProg * 0.52), 0, Math.PI * 2)
          ctx.stroke()
        }

        ctx.strokeStyle = rgba(pal.primary, r.lightMode ? 0.22 : 0.20)
        ctx.lineWidth = 1
        ctx.setLineDash([4, 7])
        ctx.beginPath()
        ctx.arc(cx, cy, scale * 1.44, r.t * 0.12, r.t * 0.12 + Math.PI * 2)
        ctx.stroke()
        ctx.setLineDash([])
      }

      if (detailed && r.shockwave >= 0) {
        const sr = scale * (0.35 + r.shockwave * 1.38)
        ctx.strokeStyle = rgba(pal.bright, (1 - r.shockwave) * 0.85)
        ctx.lineWidth = (1 - r.shockwave) * 3.5 + 0.5
        ctx.beginPath()
        ctx.arc(cx, cy, sr, 0, Math.PI * 2)
        ctx.stroke()
      }

      const ay = r.t * 0.52 + r.tiltY * 0.9
      const ax = 0.26 + Math.sin(r.t * 0.34) * 0.16 + r.tiltX * 0.7
      const scanY = Math.sin(r.t * st.scanSpeed)

      if (medium) {
        drawGimbal(ctx, cx, cy, scale * 1.28, scale * 0.38, -0.32 + r.tiltX * 0.25, r.t * 0.52, pal.primary, r.lightMode, detailed)
        drawGimbal(ctx, cx, cy, scale * 1.18, scale * 0.30, 0.54 - r.tiltY * 0.2, -r.t * 0.64, pal.bright, r.lightMode, false)
      }

      const projShell = SHELL_PTS.map((p) => {
        const wave =
          Math.sin(p.lat * 6.5 + r.t * 4.2) * r.sAmp * 0.65 +
          Math.cos(p.lon * 4.0 - r.t * 3.1) * r.sAmp * 0.55
        const swBoost =
          r.shockwave >= 0
            ? Math.max(0, 1 - Math.abs((p.lat + 1) * 0.5 - r.shockwave) * 4.5) * 0.18 * (1 - r.shockwave)
            : 0
        const jit = r.sJitter > 0 && !r.reducedMotion ? Math.sin(r.t * 28 + p.seed * 50) * r.sJitter : 0
        const rad = (r.state === 'thinking' ? 0.86 + Math.sin(r.t * 5 + p.lon * 2) * 0.06 : 1) + wave + swBoost + jit
        const rp = rot3({ x: p.x * rad, y: p.y * rad, z: p.z * rad }, ay, ax)
        const persp = fov / (fov - rp.z)
        const scanHit = Math.max(0, 1 - Math.abs(p.lat - scanY) * 4.2)
        return { sx: cx + rp.x * scale * persp, sy: cy + rp.y * scale * persp, z: rp.z, size: p.size, scanHit }
      })

      ctx.save()
      ctx.globalCompositeOperation = r.lightMode ? 'source-over' : 'lighter'

      if (r.showLines && medium) {
        ctx.lineWidth = detailed ? 0.72 : 0.45
        for (const [i, j] of EDGES) {
          const a = projShell[i]
          const b = projShell[j]
          const avgZ = (a.z + b.z) * 0.5
          const scanBoost = Math.max(a.scanHit, b.scanHit)
          const alpha = Math.max(0, (avgZ + 1) * 0.5) * (r.lightMode ? 0.16 : 0.24) + scanBoost * (r.lightMode ? 0.22 : 0.34)
          if (alpha < 0.04) continue
          ctx.strokeStyle = rgba(scanBoost > 0.4 ? pal.bright : pal.primary, Math.min(0.65, alpha))
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }
      }

      // Inner bright core plasma
      const coreR = scale * 0.42 * r.sCore
      const doneDim = r.state === 'done' ? 0.55 : 1
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 1.45)
      coreGrad.addColorStop(0, r.lightMode ? rgba(pal.primary, 0.55 * doneDim) : rgba([255, 255, 255], 0.92 * doneDim))
      coreGrad.addColorStop(0.35, rgba(pal.primary, (r.lightMode ? 0.24 : 0.58) * doneDim))
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(cx, cy, coreR * 1.45, 0, Math.PI * 2)
      ctx.fill()

      const coreCount = detailed ? CORE_PTS.length : medium ? 40 : 20
      for (let i = 0; i < coreCount; i++) {
        const p = CORE_PTS[i]
        const sc = r.sCore * (1 + Math.sin(r.t * 4.6 + p.seed * 14) * 0.09)
        const rp = rot3({ x: p.x * sc, y: p.y * sc, z: p.z * sc }, -ay * 1.7, -ax * 1.1)
        const persp = fov / (fov - rp.z)
        const px = cx + rp.x * scale * persp
        const py = cy + rp.y * scale * persp
        const depth = (rp.z + 1) * 0.5
        const spSize = (detailed ? 5.0 : medium ? 2.6 : 2.0) * (0.65 + depth * 0.7)
        ctx.globalAlpha = r.lightMode ? 0.35 + depth * 0.55 : 0.45 + depth * 0.55
        ctx.drawImage(glowBright, px - spSize / 2, py - spSize / 2, spSize, spSize)
      }

      if (medium) {
        const step = detailed ? 1 : 3
        for (let i = 0; i < RING_PTS.length; i += step) {
          const p = RING_PTS[i]
          const rp = rot3(p, r.t * 0.9 + r.tiltY * 0.5, -0.32 + r.tiltX * 0.25)
          const persp = fov / (fov - rp.z)
          const px = cx + rp.x * scale * persp
          const py = cy + rp.y * scale * persp
          const depth = Math.max(0, Math.min(1, (rp.z + 1.2) / 2.4))
          const spSize = (detailed ? 4.3 : 2.2) * p.size * (0.55 + depth * 0.75)
          ctx.globalAlpha = (r.lightMode ? 0.28 : 0.22) + depth * 0.68
          ctx.drawImage(p.size > 1.2 ? glowBright : glowMain, px - spSize / 2, py - spSize / 2, spSize, spSize)
        }
      }

      projShell.sort((a, b) => a.z - b.z)
      const shellStep = detailed ? 1 : medium ? 2 : 4
      for (let i = 0; i < projShell.length; i += shellStep) {
        const p = projShell[i]
        const depth = Math.max(0, Math.min(1, (p.z + 1) * 0.5))
        const spSize = (detailed ? 6.6 : medium ? 3.4 : 2.4) * (0.5 + depth * 0.85) * (0.7 + p.size * 0.35 + p.scanHit * 0.65)
        ctx.globalAlpha = (r.lightMode ? 0.18 : 0.14) + depth * 0.82 + p.scanHit * 0.22
        ctx.drawImage(depth > 0.68 || p.scanHit > 0.45 ? glowBright : glowMain, p.sx - spSize / 2, p.sy - spSize / 2, spSize, spSize)
      }

      if (detailed) {
        for (const p of DUST_PTS) {
          const rp = rot3(p, -r.t * 0.18 + r.tiltY * 0.25, r.t * 0.08 + r.tiltX * 0.25)
          const persp = fov / (fov - rp.z)
          const px = cx + rp.x * scale * persp
          const py = cy + rp.y * scale * persp
          const depth = Math.max(0, Math.min(1, (rp.z + 1.4) / 2.8))
          const spSize = 4.4 * p.size
          ctx.globalAlpha = (r.lightMode ? 0.18 : 0.25) * depth
          ctx.drawImage(glowMain, px - spSize / 2, py - spSize / 2, spSize, spSize)
        }
      }

      ctx.restore()

      if (r.state === 'done' && showCheck) {
        ctx.save()
        ctx.strokeStyle = r.lightMode ? '#15803D' : '#FFFFFF'
        ctx.shadowColor = r.lightMode ? 'rgba(255,255,255,0.8)' : 'rgba(4,47,36,0.9)'
        ctx.shadowBlur = detailed ? 10 : 4
        ctx.lineWidth = detailed ? 4.4 : medium ? 2.5 : 1.8
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        const s = scale * 0.26
        ctx.beginPath()
        ctx.moveTo(cx - s, cy + s * 0.1)
        ctx.lineTo(cx - s * 0.2, cy + s * 0.9)
        ctx.lineTo(cx + s * 1.15, cy - s * 0.72)
        ctx.stroke()
        ctx.restore()
      }

      if (!r.reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()
    return () => cancelAnimationFrame(rafId)
  }, [size, reducedMotion, showCheck, lightMode])

  if (reducedTransparency) {
    const colorMap: Record<ParticleOrbState, string> = {
      idle: 'bg-[#0060DC]',
      listening: 'bg-[#007AFF]',
      thinking: 'bg-[#4F46E5]',
      speaking: 'bg-[#0072EB]',
      done: 'bg-[#16A34A]',
      error: 'bg-[#DC2626]',
    }
    return (
      <span
        role="img"
        aria-label={ariaLabel}
        style={{ width: size, height: size }}
        className={cn('inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white/70 shadow-sm', colorMap[state], className)}
      />
    )
  }

  return (
    <div
      role={onClick || interactive ? 'button' : 'img'}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      style={{ width: size, height: size }}
      onPointerMove={
        interactive
          ? (e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              refs.current.targetTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.15
              refs.current.targetTiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.92
            }
          : undefined
      }
      onPointerLeave={
        interactive
          ? () => {
              refs.current.targetTiltX = 0
              refs.current.targetTiltY = 0
            }
          : undefined
      }
      onClick={() => {
        if (interactive) refs.current.shockwave = 0
        onClick?.()
      }}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                if (interactive) refs.current.shockwave = 0
                onClick()
              }
            }
          : undefined
      }
      className={cn('relative inline-flex shrink-0 items-center justify-center select-none', interactive && 'cursor-pointer', className)}
    >
      <canvas ref={canvasRef} style={{ width: size, height: size }} className="block" />
    </div>
  )
}

export interface GlassOrbBadgeProps {
  state?: ParticleOrbState
  tone?: ParticleOrbTone
  label: string
  hint?: string
  onClick?: () => void
  className?: string
}

const STATE_RING_TINT: Record<ParticleOrbState, string> = {
  idle: 'border-[#3094FF]/25',
  listening: 'border-[#38BDF8]/45',
  thinking: 'border-[#6366F1]/40',
  speaking: 'border-[#52D2FF]/45',
  done: 'border-[#34C759]/45',
  error: 'border-[#FF3B30]/45',
}

/**
 * GlassOrbBadge — compact floating status pill pairing a mini GlassParticleOrb with
 * crisp Apple-native typography, ideal for assistant headers, composers, and HUD bars.
 */
export function GlassOrbBadge({
  state = 'idle',
  tone = 'ice',
  label,
  hint,
  onClick,
  className,
}: GlassOrbBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'o3-material-surface inline-flex cursor-pointer items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 text-left transition-transform duration-150 active:scale-[0.97]',
        STATE_RING_TINT[state],
        className,
      )}
    >
      <GlassParticleOrb state={state} tone={tone} size={28} interactive={false} />
      <span className="flex flex-col leading-tight">
        <span className="text-[12px] font-semibold text-[var(--o3-ink)]">{label}</span>
        {hint && <span className="text-[10px] text-[var(--o3-ink-muted)]">{hint}</span>}
      </span>
    </button>
  )
}
