import { useMemo, useRef, useState } from 'react'

import { useOnly3UI } from '@/core/provider'
import LiquidGlass from '@/vendor/rdev-liquid-glass'
import { Glass, glassValue } from '@/vendor/samasante-liquid-glass'
import { UpstreamCard } from './UpstreamStage'

const STRIPE_COLORS = ['#0B3954', '#007AFF', '#2094A8', '#5856D6', '#2E9E5B', '#D97706', '#C9342B']

function ColorStripeBackdrop() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px]">
      <div className="absolute inset-0 grid grid-cols-7">
        {STRIPE_COLORS.map((color) => (
          <div key={color} style={{ backgroundColor: color }} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 font-mono text-[10.5px] font-semibold tracking-wider text-white/80 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
        <div className="flex justify-between">
          <span>OPTICAL REFRACTION</span>
          <span>SDF / FE-DISPLACEMENT</span>
        </div>
        <div className="text-center font-sans text-[32px] font-bold tracking-tight text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)]">
          Liquid Glass
        </div>
        <div className="flex justify-between">
          <span>CHROMATIC SPLIT</span>
          <span>MACOS 26 NEUTRAL</span>
        </div>
      </div>
    </div>
  )
}

function SamasantePanelDemo() {
  const [strength, setStrength] = useState(0.08)
  const [frost, setFrost] = useState(1.2)
  const [dispersion, setDispersion] = useState(0.45)

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative h-[220px] w-full overflow-hidden rounded-[18px]">
        <ColorStripeBackdrop />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <Glass
            refract={<ColorStripeBackdrop />}
            behind="#1C1C1E"
            radius={24}
            className="pointer-events-auto flex w-full max-w-[300px] flex-col gap-1.5 rounded-[24px] px-6 py-5 text-white shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
            optics={{
              strength,
              frost,
              dispersion,
              depth: 0.42,
              curvature: 0.48,
              bend: 0.55,
              bendWidth: 0.16,
              specular: 0.9,
              brightness: 0.08,
            }}
          >
            <span className="text-[11px] font-semibold tracking-wider text-white/80 uppercase">Refract Panel</span>
            <span className="text-[17px] font-semibold tracking-tight">实时 DOM 折射面板</span>
            <span className="text-[12px] text-white/80">跨浏览器 SVG SDF 位移 + 色散</span>
          </Glass>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-[11.5px] text-[var(--o3-ink-muted)]">
        <label className="flex flex-col gap-1">
          <span className="flex justify-between tabular-nums">
            <span>折射强度</span>
            <span className="text-[var(--o3-ink)]">{strength.toFixed(2)}</span>
          </span>
          <input type="range" min={0} max={0.18} step={0.01} value={strength} onChange={(e) => setStrength(Number(e.target.value))} className="accent-[#007AFF]" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between tabular-nums">
            <span>雾化模糊</span>
            <span className="text-[var(--o3-ink)]">{frost.toFixed(1)}</span>
          </span>
          <input type="range" min={0} max={6} step={0.2} value={frost} onChange={(e) => setFrost(Number(e.target.value))} className="accent-[#007AFF]" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between tabular-nums">
            <span>边缘色散</span>
            <span className="text-[var(--o3-ink)]">{dispersion.toFixed(2)}</span>
          </span>
          <input type="range" min={0} max={1} step={0.05} value={dispersion} onChange={(e) => setDispersion(Number(e.target.value))} className="accent-[#007AFF]" />
        </label>
      </div>
    </div>
  )
}

function SamasanteLoupeDemo() {
  const { resolvedTheme } = useOnly3UI()
  const cx = useMemo(() => glassValue(0.5), [])
  const cy = useMemo(() => glassValue(0.5), [])
  const boxRef = useRef<HTMLDivElement>(null)
  const bgHex = resolvedTheme === 'dark' ? '#1C1C1E' : '#F7F7F9'

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = boxRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return
    cx.set(Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / rect.width)))
    cy.set(Math.max(0.18, Math.min(0.82, (e.clientY - rect.top) / rect.height)))
  }

  const loupeScene = (
    <div
      className="flex h-full w-full flex-col justify-between bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:28px_28px] p-6 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]"
      style={{ backgroundColor: bgHex }}
    >
      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--o3-ink-muted)]">
        <span>移动光标拖动折射放大镜</span>
        <span className="font-mono">glassValue() signal</span>
      </div>
      <div>
        <p className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--o3-ink)]">
          Refractive <span className="text-[#007AFF] dark:text-[#0A84FF]">Loupe</span>
        </p>
        <p className="mt-1 text-[13px] text-[var(--o3-ink-muted)]">
          通过零重渲染信号直接更新 SVG 位移中心，Safari 与 Chromium 均支持。
        </p>
      </div>
      <div className="flex gap-2">
        <span className="rounded-full bg-[#007AFF]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#007AFF] dark:text-[#64B5FF]">SDF Dome</span>
        <span className="rounded-full bg-[#34C759]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#1E8E3E] dark:text-[#6EE78E]">Signal</span>
        <span className="rounded-full bg-[#FF9500]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#C96C00] dark:text-[#FFC466]">Zero Deps</span>
      </div>
    </div>
  )

  return (
    <div
      ref={boxRef}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        cx.set(0.5)
        cy.set(0.5)
      }}
      className="relative h-[220px] w-full cursor-crosshair overflow-hidden rounded-[18px] border border-[var(--o3-hairline)] select-none"
      style={{ backgroundColor: bgHex }}
    >
      <Glass
        refract={loupeScene}
        behind={bgHex}
        size={112}
        radius={56}
        pixelUnits
        center={{ x: cx, y: cy }}
        optics={{
          strength: 0.085,
          depth: 0.85,
          curvature: 0.78,
          dispersion: 0.35,
          frost: 0,
          specular: 0.9,
          brightness: 0.02,
          bend: 0.35,
        }}
        className="h-full w-full"
      >
        {loupeScene}
      </Glass>
    </div>
  )
}

function RdevLiquidGlassDemo() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'standard' | 'polar' | 'prominent' | 'shader'>('standard')
  const [displacement, setDisplacement] = useState(64)
  const [aberration, setAberration] = useState(2)
  const [overLight, setOverLight] = useState(false)

  return (
    <div className="flex w-full flex-col gap-4">
      <div ref={stageRef} className="relative h-[220px] w-full overflow-hidden rounded-[18px]">
        <ColorStripeBackdrop />
        <LiquidGlass
          mouseContainer={stageRef}
          mode={mode}
          displacementScale={displacement}
          aberrationIntensity={aberration}
          elasticity={0.18}
          blurAmount={0.08}
          saturation={145}
          cornerRadius={999}
          padding="16px 32px"
          overLight={overLight}
          style={{ position: 'absolute', top: '50%', left: '50%' }}
        >
          <span className={`text-[15px] font-semibold tracking-tight whitespace-nowrap ${overLight ? 'text-neutral-900' : 'text-white'}`}>
            rdev / {mode}
          </span>
        </LiquidGlass>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-[var(--o3-ink-muted)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['standard', 'polar', 'prominent', 'shader'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === m
                  ? 'bg-[#007AFF] text-white dark:bg-[#0A84FF]'
                  : 'bg-black/[0.05] text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-1.5">
          <input type="checkbox" checked={overLight} onChange={(e) => setOverLight(e.target.checked)} className="accent-[#007AFF]" />
          <span>overLight</span>
        </label>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-1.5 tabular-nums">
            <span>位移 {displacement}</span>
            <input type="range" min={16} max={120} step={4} value={displacement} onChange={(e) => setDisplacement(Number(e.target.value))} className="w-20 accent-[#007AFF]" />
          </label>
          <label className="flex items-center gap-1.5 tabular-nums">
            <span>色差 {aberration}</span>
            <input type="range" min={0} max={5} step={0.5} value={aberration} onChange={(e) => setAberration(Number(e.target.value))} className="w-16 accent-[#007AFF]" />
          </label>
        </div>
      </div>
    </div>
  )
}

export function SamasanteShowcase() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <UpstreamCard
        source="samasante"
        verb="Refract"
        name="Glass (refract 面板)"
        description="零运行时依赖：将目标 DOM 节点作为 refract 输入，生成圆角 SDF 位移贴图并通过 SVG feDisplacementMap 实时折射。"
        importSnippet="import { Glass } from '@/vendor/samasante-liquid-glass'"
      >
        <SamasantePanelDemo />
      </UpstreamCard>

      <UpstreamCard
        source="samasante"
        verb="Loupe Signal"
        name="Glass + glassValue 放大镜"
        description="通过内置轻量 signal 驱动 center.x / center.y，鼠标移动时无需 React 重渲染即可更新透镜位置与边缘折射。"
        importSnippet="import { Glass, glassValue } from '@/vendor/samasante-liquid-glass'"
      >
        <SamasanteLoupeDemo />
      </UpstreamCard>
    </div>
  )
}

export function RdevShowcase() {
  return (
    <div className="grid grid-cols-1 gap-5">
      <UpstreamCard
        source="rdev"
        verb="Elastic Pill"
        name="LiquidGlass (4 Modes + Chromatic Aberration)"
        description="提供 standard / polar / prominent / shader 四种位移贴图模式、鼠标弹性跟随与边缘色差；Firefox 等浏览器下自动降级为常规毛玻璃。"
        importSnippet="import LiquidGlass from '@/vendor/rdev-liquid-glass'"
      >
        <RdevLiquidGlassDemo />
      </UpstreamCard>
    </div>
  )
}
