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
  /** Rendered layout diameter in CSS px. Automatically scales particle density. */
  size?: number
  /** Show sparse holographic neighbor lines on the primary shell. */
  showLines?: boolean
  /** Hover magnetic field polarity when `interactive` is enabled. */
  hoverMode?: 'attract' | 'repel'
  /** Optional external audio amplitude (0..1) used during listening / speaking states. */
  audioLevel?: number
  /** Enable hover magnetism, click surface ripple, and elastic drag-to-stretch & spin. */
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

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Wave {
  ox: Vec3
  age: number
}

interface PaletteSpec {
  primary: [number, number, number]
  bright: [number, number, number]
  deep: [number, number, number]
}

// Deterministic sphere-only geometry: inner core (96) + outer Fibonacci shell (280) = 376 pts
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

const CORE_PTS = makeShell(96, 0.34, 1.1)
const SHELL_PTS = makeShell(280, 0.96, 0.0)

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
  { baseSpin: number; amp: number; core: number; scanSpeed: number; jitter: number; palette?: { dark: PaletteSpec; light: PaletteSpec } }
> = {
  idle: { baseSpin: 0.3, amp: 0.022, core: 1.0, scanSpeed: 0.52, jitter: 0 },
  listening: {
    baseSpin: 0.54,
    amp: 0.08,
    core: 1.14,
    scanSpeed: 1.1,
    jitter: 0,
    palette: {
      dark: { primary: [56, 189, 248], bright: [224, 248, 255], deep: [10, 132, 255] },
      light: { primary: [0, 122, 255], bright: [14, 72, 165], deep: [48, 176, 199] },
    },
  },
  thinking: {
    baseSpin: 1.4,
    amp: 0.048,
    core: 0.8,
    scanSpeed: 2.1,
    jitter: 0.01,
    palette: {
      dark: { primary: [110, 128, 255], bright: [226, 232, 255], deep: [67, 56, 202] },
      light: { primary: [79, 70, 229], bright: [49, 46, 129], deep: [0, 122, 255] },
    },
  },
  speaking: {
    baseSpin: 0.82,
    amp: 0.15,
    core: 1.22,
    scanSpeed: 1.45,
    jitter: 0.006,
    palette: {
      dark: { primary: [82, 210, 255], bright: [236, 252, 255], deep: [30, 118, 240] },
      light: { primary: [0, 114, 235], bright: [12, 62, 148], deep: [48, 176, 199] },
    },
  },
  done: {
    baseSpin: 0.34,
    amp: 0.012,
    core: 0.96,
    scanSpeed: 0.58,
    jitter: 0,
    palette: {
      dark: { primary: [52, 211, 118], bright: [208, 255, 224], deep: [20, 148, 86] },
      light: { primary: [22, 163, 74], bright: [15, 118, 56], deep: [16, 132, 68] },
    },
  },
  error: {
    baseSpin: 0.72,
    amp: 0.068,
    core: 1.06,
    scanSpeed: 2.2,
    jitter: 0.075,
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

function rot3(x: number, y: number, z: number, ay: number, ax: number): Vec3 {
  const cy = Math.cos(ay)
  const sy = Math.sin(ay)
  const x1 = x * cy - z * sy
  const z1 = x * sy + z * cy
  const cx = Math.cos(ax)
  const sx = Math.sin(ax)
  return { x: x1, y: y * cx - z1 * sx, z: y * sx + z1 * cx }
}

function invRot3(x: number, y: number, z: number, ay: number, ax: number): Vec3 {
  const cx = Math.cos(-ax)
  const sx = Math.sin(-ax)
  const y1 = y * cx - z * sx
  const z1 = y * sx + z * cx
  const cy = Math.cos(-ay)
  const sy = Math.sin(-ay)
  return { x: x * cy - z1 * sy, y: y1, z: x * sy + z1 * cy }
}

// Smooth C-infinity incompressible stretch along (sx, sy) with mild convex teardrop bias.
// Keeps the silhouette rounded and prevents flat D-shape folding at any pull angle.
function deformVolumePreserving(rx: number, ry: number, rz: number, sx: number, sy: number) {
  const mag = Math.hypot(sx, sy)
  if (mag < 0.001) return { x: rx, y: ry, z: rz, bulge: 0 }
  const ux = sx / mag
  const uy = sy / mag
  const para = rx * ux + ry * uy
  const px = rx - para * ux
  const py = ry - para * uy
  const elong = 1 + 0.36 * Math.tanh(mag * 0.85)
  const perp = 1 / Math.sqrt(elong)
  const teardrop = 1 + 0.11 * Math.tanh(mag * 0.7) * Math.tanh(para * 1.1)
  const newPara = para * elong
  return {
    x: ux * newPara + px * perp * teardrop,
    y: uy * newPara + py * perp * teardrop,
    z: rz * perp * teardrop,
    bulge: Math.max(0, para) * Math.tanh(mag * 0.85),
  }
}

/**
 * GlassParticleOrb — sphere-only 3D Fibonacci particle core (nucleus + primary shell +
 * sparse lattice lines, 376 particles). Supports state-driven deep-sea ice blue / semantic
 * color & motion choreography, hover magnetism, click surface ripple, and unified
 * volume-preserving elastic drag-to-stretch with inertial spin and damped rebound.
 */
export function GlassParticleOrb({
  state = 'idle',
  tone = 'ice',
  size = 180,
  showLines = true,
  hoverMode = 'attract',
  audioLevel,
  interactive = true,
  surface = 'auto',
  showCheck = true,
  onClick,
  className,
  'aria-label': ariaLabel = 'AI 粒子球状态指示器',
}: GlassParticleOrbProps) {
  const { resolvedTheme, reducedMotion, reducedTransparency } = useOnly3UI()
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lightMode = surface === 'auto' ? resolvedTheme === 'light' : surface === 'light'
  const detailed = size >= 96
  const medium = size >= 40
  const pad = interactive && detailed ? Math.round(size * 0.65) : 0

  const refs = useRef({
    state,
    tone,
    showLines,
    hoverMode,
    audioLevel,
    lightMode,
    reducedMotion,
    t: 0,
    angleY: 0,
    angleX: 0.26,
    omegaY: STATE_PARAMS[state].baseSpin,
    omegaX: 0,
    sAmp: STATE_PARAMS[state].amp,
    sCore: STATE_PARAMS[state].core,
    sJitter: STATE_PARAMS[state].jitter,
    body: { x: 0, y: 0, vx: 0, vy: 0 },
    coreLag: { x: 0, y: 0, vx: 0, vy: 0 },
    pull: { x: 0, y: 0, vx: 0, vy: 0 },
    corePull: { x: 0, y: 0, vx: 0, vy: 0 },
    pointerInside: false,
    ptrX: 0,
    ptrY: 0,
    prevPtrX: 0,
    prevPtrY: 0,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartY: 0,
    dragVelX: 0,
    dragVelY: 0,
    waves: [] as Wave[],
    shakeT: 0,
    prevState: state,
  })

  if (refs.current.prevState !== state) {
    if (state === 'error') refs.current.shakeT = 0
    if (state === 'done' || state === 'listening' || state === 'thinking') {
      refs.current.waves.push({ ox: { x: 0, y: 0, z: 1 }, age: 0 })
    }
    refs.current.prevState = state
  }
  refs.current.state = state
  refs.current.tone = tone
  refs.current.showLines = showLines
  refs.current.hoverMode = hoverMode
  refs.current.audioLevel = audioLevel
  refs.current.lightMode = lightMode
  refs.current.reducedMotion = reducedMotion

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const cw = size + pad * 2
    const ch = size + pad * 2
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.width = Math.round(cw * dpr)
    cv.height = Math.round(ch * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const scale = size * 0.305
    const fov = 3.2
    let rafId = 0
    let lastTs = performance.now()

    const draw = (now = performance.now()) => {
      const r = refs.current
      const rawDt = (now - lastTs) / 1000
      lastTs = now
      const dt = Math.min(0.032, Math.max(0.004, rawDt))
      const k60 = dt / 0.016

      const st = STATE_PARAMS[r.state]
      const targetAmp = r.audioLevel !== undefined ? Math.max(0.02, r.audioLevel * 0.24) : st.amp
      r.sAmp += (targetAmp - r.sAmp) * (1 - Math.pow(0.92, k60))
      r.sCore += (st.core - r.sCore) * (1 - Math.pow(0.92, k60))
      r.sJitter += (st.jitter - r.sJitter) * (1 - Math.pow(0.9, k60))

      if (!r.reducedMotion) {
        r.t += dt
        r.shakeT += 0.04 * k60

        const restY = st.baseSpin
        r.omegaY = restY + (r.omegaY - restY) * Math.pow(r.dragging ? 0.9 : 0.968, k60)
        r.omegaX *= Math.pow(r.dragging ? 0.9 : 0.955, k60)
        r.angleY += r.omegaY * dt
        r.angleX += r.omegaX * dt
        if (!r.dragging) {
          const restX = 0.26 + Math.sin(r.t * 0.34) * 0.1
          r.angleX += (restX - r.angleX) * (1 - Math.pow(0.978, k60))
        } else {
          r.angleX = Math.max(-1.05, Math.min(1.05, r.angleX))
        }

        let targetBodyX = 0
        let targetBodyY = 0
        let targetPullX = 0
        let targetPullY = 0

        if (interactive && r.dragging && r.dragMoved) {
          const dx = (r.ptrX - r.dragStartX) / Math.max(1, scale)
          const dy = (r.ptrY - r.dragStartY) / Math.max(1, scale)
          const mag = Math.hypot(dx, dy)
          targetBodyX = 0.72 * Math.tanh(Math.abs(dx) * 0.65) * Math.sign(dx)
          targetBodyY = 0.18 * Math.tanh(Math.abs(dy) * 0.85) * Math.sign(dy)
          const maxSafe = mag > 2.2 ? 2.2 / mag : 1
          targetPullX = dx * maxSafe
          targetPullY = dy * maxSafe
        } else if (interactive && r.pointerInside) {
          const hx = (r.ptrX - size / 2) / Math.max(1, scale)
          const hy = (r.ptrY - size / 2) / Math.max(1, scale)
          const hd = Math.hypot(hx, hy)
          const sign = r.hoverMode === 'attract' ? 1 : -1
          if (hd < 2.2) {
            const w = Math.exp(-hd * hd * 0.45) * 0.14 * sign
            targetBodyX = hx * w
            targetBodyY = hy * w * 0.55
            targetPullX = hx * w * 1.25
            targetPullY = hy * w * 0.9
          }
        }

        const bK = r.dragging ? 0.18 : 0.1
        const bD = Math.pow(r.dragging ? 0.68 : 0.78, k60)
        r.body.vx = (r.body.vx + (targetBodyX - r.body.x) * bK * k60) * bD
        r.body.vy = (r.body.vy + (targetBodyY - r.body.y) * bK * k60) * bD
        r.body.x += r.body.vx * k60
        r.body.y += r.body.vy * k60

        const pK = r.dragging ? 0.2 : 0.13
        const pD = Math.pow(r.dragging ? 0.66 : 0.74, k60)
        r.pull.vx = (r.pull.vx + (targetPullX - r.pull.x) * pK * k60) * pD
        r.pull.vy = (r.pull.vy + (targetPullY - r.pull.y) * pK * k60) * pD
        r.pull.x += r.pull.vx * k60
        r.pull.y += r.pull.vy * k60

        // Inner core trails slightly from inertia, then settles coaxially & elongated inside the shell
        r.coreLag.vx = (r.coreLag.vx + (r.body.x * 0.96 - r.coreLag.x) * 0.105 * k60) * Math.pow(0.74, k60)
        r.coreLag.vy = (r.coreLag.vy + (r.body.y * 0.96 - r.coreLag.y) * 0.105 * k60) * Math.pow(0.74, k60)
        r.coreLag.x += r.coreLag.vx * k60
        r.coreLag.y += r.coreLag.vy * k60

        r.corePull.vx = (r.corePull.vx + (r.pull.x * 0.94 - r.corePull.x) * 0.135 * k60) * Math.pow(0.72, k60)
        r.corePull.vy = (r.corePull.vy + (r.pull.y * 0.94 - r.corePull.y) * 0.135 * k60) * Math.pow(0.72, k60)
        r.corePull.x += r.corePull.vx * k60
        r.corePull.y += r.corePull.vy * k60

        for (let i = r.waves.length - 1; i >= 0; i--) {
          r.waves[i].age += 0.03 * k60
          if (r.waves[i].age > 1.35) r.waves.splice(i, 1)
        }
      }

      const palSet = st.palette ?? BASE_TONES[r.tone]
      const pal = r.lightMode ? palSet.light : palSet.dark

      ctx.clearRect(0, 0, cw, ch)
      const shakeX =
        r.state === 'error' && !r.reducedMotion
          ? Math.sin(r.shakeT * 30) * Math.exp(-r.shakeT * 1.35) * (size * 0.024)
          : 0
      const ox = cw / 2 + shakeX
      const oy = ch / 2
      const cx = ox + r.body.x * scale
      const cy = oy + r.body.y * scale
      const hcx = ox + r.coreLag.x * scale
      const hcy = oy + r.coreLag.y * scale

      const glowMain = getGlowSprite(pal.primary, r.lightMode)
      const glowBright = getGlowSprite(pal.bright, r.lightMode)
      const corePullMag = Math.hypot(r.corePull.x, r.corePull.y)
      const coreElong = 1 + 0.36 * Math.tanh(corePullMag * 0.85)
      const corePerp = 1 / Math.sqrt(coreElong)
      const coreAng = Math.atan2(r.corePull.y, r.corePull.x)

      // Ambient halo stretched coaxially with the inner core
      ctx.save()
      ctx.translate(hcx, hcy)
      if (corePullMag > 0.01) {
        ctx.rotate(coreAng)
        ctx.scale(coreElong, corePerp)
        ctx.rotate(-coreAng)
      }
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, scale * 1.62)
      halo.addColorStop(0, rgba(pal.primary, r.lightMode ? 0.16 : 0.36))
      halo.addColorStop(0.45, rgba(pal.deep, r.lightMode ? 0.08 : 0.15))
      halo.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(0, 0, scale * 1.62, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      const scanY = Math.sin(r.t * st.scanSpeed)
      const projShell = SHELL_PTS.map((p) => {
        let waveDisp =
          Math.sin(p.lat * 6.5 + r.t * 3.8) * r.sAmp * 0.65 +
          Math.cos(p.lon * 4.0 - r.t * 2.9) * r.sAmp * 0.55
        let wHot = 0
        for (const w of r.waves) {
          const dot = Math.max(-1, Math.min(1, p.x * w.ox.x + p.y * w.ox.y + p.z * w.ox.z))
          const angDist = Math.acos(dot) / Math.PI
          const env = Math.exp(-Math.pow((angDist - w.age) * 5.2, 2)) * Math.max(0, 1 - w.age / 1.35)
          waveDisp += Math.cos((angDist - w.age) * 14) * env * 0.15
          wHot = Math.max(wHot, env)
        }
        const jit = r.sJitter > 0 && !r.reducedMotion ? Math.sin(r.t * 26 + p.seed * 50) * r.sJitter : 0
        const rad = (r.state === 'thinking' ? 0.87 + Math.sin(r.t * 4.6 + p.lon * 2) * 0.05 : 1) + waveDisp + jit
        const rp = rot3(p.x * rad, p.y * rad, p.z * rad, r.angleY, r.angleX)
        const def = deformVolumePreserving(rp.x, rp.y, rp.z, r.pull.x, r.pull.y)
        const persp = fov / (fov - def.z)
        const scanHit = Math.max(0, 1 - Math.abs(p.lat - scanY) * 4.2)
        return {
          sx: cx + def.x * scale * persp,
          sy: cy + def.y * scale * persp,
          z: def.z,
          size: p.size,
          hot: Math.max(wHot, Math.min(0.8, def.bulge * 0.55)),
          scanHit,
        }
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
          const hotBoost = Math.max(a.hot, b.hot)
          const alpha =
            Math.max(0, (avgZ + 1) * 0.5) * (r.lightMode ? 0.16 : 0.24) + scanBoost * 0.26 + hotBoost * 0.28
          if (alpha < 0.04) continue
          ctx.strokeStyle = rgba(hotBoost > 0.35 || scanBoost > 0.4 ? pal.bright : pal.primary, Math.min(0.72, alpha))
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }
      }

      // Inner bright core plasma (stretches coaxially and brightens slightly under tension)
      const doneDim = r.state === 'done' ? 0.55 : 1
      const tensionBoost = 1 + 0.2 * Math.tanh(corePullMag * 0.85)
      const coreR = scale * 0.42 * r.sCore
      ctx.save()
      ctx.translate(hcx, hcy)
      if (corePullMag > 0.01) {
        ctx.rotate(coreAng)
        ctx.scale(coreElong, corePerp)
        ctx.rotate(-coreAng)
      }
      const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR * 1.45)
      coreGrad.addColorStop(
        0,
        r.lightMode
          ? rgba(pal.primary, Math.min(0.85, 0.55 * doneDim * tensionBoost))
          : rgba([255, 255, 255], Math.min(1, 0.92 * doneDim * tensionBoost)),
      )
      coreGrad.addColorStop(0.35, rgba(pal.primary, Math.min(0.85, (r.lightMode ? 0.24 : 0.58) * doneDim * tensionBoost)))
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(0, 0, coreR * 1.45, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      const coreCount = detailed ? CORE_PTS.length : medium ? 40 : 20
      for (let i = 0; i < coreCount; i++) {
        const p = CORE_PTS[i]
        const sc = r.sCore * (1 + Math.sin(r.t * 4.2 + p.seed * 14) * 0.08)
        const rp = rot3(p.x * sc, p.y * sc, p.z * sc, -r.angleY * 1.5, -r.angleX * 0.85)
        const def = deformVolumePreserving(rp.x, rp.y, rp.z, r.corePull.x, r.corePull.y)
        const persp = fov / (fov - def.z)
        const px = hcx + def.x * scale * persp
        const py = hcy + def.y * scale * persp
        const spSize = (detailed ? 5.0 : medium ? 2.6 : 2.0) * (0.65 + (def.z + 1) * 0.35) * (1 + 0.14 * Math.tanh(corePullMag * 0.8))
        ctx.globalAlpha = Math.min(1, (0.4 + (def.z + 1) * 0.3) * tensionBoost)
        ctx.drawImage(glowBright, px - spSize / 2, py - spSize / 2, spSize, spSize)
      }

      projShell.sort((a, b) => a.z - b.z)
      const shellStep = detailed ? 1 : medium ? 2 : 4
      for (let i = 0; i < projShell.length; i += shellStep) {
        const p = projShell[i]
        const depth = Math.max(0, Math.min(1, (p.z + 1) * 0.5))
        const spSize =
          (detailed ? 6.6 : medium ? 3.4 : 2.4) *
          (0.5 + depth * 0.85) *
          (0.7 + p.size * 0.35 + p.scanHit * 0.55 + p.hot * 0.45)
        ctx.globalAlpha = Math.min(1, (r.lightMode ? 0.18 : 0.16) + depth * 0.82 + p.scanHit * 0.2 + p.hot * 0.22)
        ctx.drawImage(
          depth > 0.68 || p.scanHit > 0.45 || p.hot > 0.5 ? glowBright : glowMain,
          p.sx - spSize / 2,
          p.sy - spSize / 2,
          spSize,
          spSize,
        )
      }

      ctx.restore()

      // Subtle origin anchor & dashed tether rendered above glow fog during active stretch
      const bMag = Math.hypot(r.body.x, r.body.y)
      if (interactive && detailed && bMag > 0.08 && r.dragging && r.dragMoved) {
        ctx.save()
        const tetherColor: [number, number, number] = r.lightMode ? [37, 99, 235] : [147, 197, 253]
        const tetherAlpha = Math.min(r.lightMode ? 0.38 : 0.48, bMag * 0.72)
        ctx.strokeStyle = rgba(tetherColor, tetherAlpha)
        ctx.lineWidth = 1.2
        ctx.setLineDash([4, 4])
        ctx.beginPath()
        ctx.moveTo(ox, oy)
        ctx.lineTo(cx, cy)
        ctx.stroke()
        ctx.setLineDash([])
        ctx.strokeStyle = rgba(tetherColor, tetherAlpha * 0.9)
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(ox, oy, 5.5, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = rgba(tetherColor, Math.min(0.85, tetherAlpha * 1.4))
        ctx.beginPath()
        ctx.arc(ox, oy, 2.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      if (r.state === 'done' && showCheck) {
        ctx.save()
        ctx.strokeStyle = r.lightMode ? '#15803D' : '#FFFFFF'
        ctx.shadowColor = r.lightMode ? 'rgba(255,255,255,0.85)' : 'rgba(4,47,36,0.9)'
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

    rafId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafId)
  }, [size, pad, detailed, medium, interactive, reducedMotion, showCheck, lightMode])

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
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white/70 shadow-sm',
          colorMap[state],
          className,
        )}
      />
    )
  }

  const endPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = refs.current
    if (!r.dragging) return
    r.dragging = false
    const host = hostRef.current
    if (!host) return
    const rect = host.getBoundingClientRect()
    const scale = Math.max(1, size * 0.305)
    if (!r.dragMoved) {
      const px = e.clientX - rect.left
      const py = e.clientY - rect.top
      const nx = (px - size / 2) / scale
      const ny = (py - size / 2) / scale
      const d2 = nx * nx + ny * ny
      const nz = d2 < 1 ? Math.sqrt(1 - d2) : 0
      const len = Math.hypot(nx, ny, nz) || 1
      r.waves.push({ ox: invRot3(nx / len, ny / len, nz / len, r.angleY, r.angleX), age: 0 })
      r.body.vx += nx * 0.05
      r.body.vy += ny * 0.05
      onClick?.()
    } else {
      r.omegaY = Math.max(-5.5, Math.min(5.5, r.omegaY + (r.dragVelX / scale) * 2.2))
      r.omegaX = Math.max(-3.8, Math.min(3.8, r.omegaX + (r.dragVelY / scale) * 1.6))
      const rawX = (r.ptrX - r.dragStartX) / scale
      const rawY = (r.ptrY - r.dragStartY) / scale
      const len = Math.hypot(rawX, rawY, 0.4) || 1
      r.waves.push({ ox: invRot3(rawX / len, rawY / len, 0.4 / len, r.angleY, r.angleX), age: 0.08 })
    }
  }

  return (
    <div
      ref={hostRef}
      role={onClick || interactive ? 'button' : 'img'}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      style={{ width: size, height: size }}
      onPointerDown={
        interactive
          ? (e) => {
              if (e.button !== 0 && e.pointerType === 'mouse') return
              e.currentTarget.setPointerCapture(e.pointerId)
              const rect = e.currentTarget.getBoundingClientRect()
              const r = refs.current
              r.ptrX = r.prevPtrX = r.dragStartX = e.clientX - rect.left
              r.ptrY = r.prevPtrY = r.dragStartY = e.clientY - rect.top
              r.pointerInside = true
              r.dragging = true
              r.dragMoved = false
              r.dragVelX = 0
              r.dragVelY = 0
            }
          : undefined
      }
      onPointerMove={
        interactive
          ? (e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const r = refs.current
              r.prevPtrX = r.ptrX
              r.prevPtrY = r.ptrY
              r.ptrX = e.clientX - rect.left
              r.ptrY = e.clientY - rect.top
              r.pointerInside = true
              if (r.dragging) {
                r.dragVelX = r.ptrX - r.prevPtrX
                r.dragVelY = r.ptrY - r.prevPtrY
                if (Math.hypot(r.ptrX - r.dragStartX, r.ptrY - r.dragStartY) > 4) r.dragMoved = true
                const scale = Math.max(1, size * 0.305)
                r.omegaY += (r.dragVelX / scale) * 0.25
                r.omegaX += (r.dragVelY / scale) * 0.16
              }
            }
          : undefined
      }
      onPointerUp={interactive ? endPointer : undefined}
      onPointerCancel={interactive ? endPointer : undefined}
      onPointerLeave={
        interactive
          ? () => {
              if (!refs.current.dragging) refs.current.pointerInside = false
            }
          : undefined
      }
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                if (interactive) refs.current.waves.push({ ox: { x: 0, y: 0, z: 1 }, age: 0 })
                onClick()
              }
            }
          : undefined
      }
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center select-none touch-none',
        interactive && 'cursor-grab active:cursor-grabbing',
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: size + pad * 2,
          height: size + pad * 2,
          left: -pad,
          top: -pad,
        }}
        className="pointer-events-none absolute block"
      />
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
