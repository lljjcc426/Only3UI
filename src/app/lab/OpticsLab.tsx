import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import {
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassSegments,
  GlassSlider,
  GlassSwitch,
  useOnly3UI,
  useOpticalTierLabel,
  type Only3EngineMode,
} from '@/components'
import tokensData from '../../../tokens/tokens.json'

/**
 * OpticsLab — Live refraction tuning workbench, 3-tier engine comparator,
 * accessibility compliance audit, and 3-layer Design Token + SwiftUI parity inspector.
 */
export function OpticsLab() {
  const { engine, setEngine, reducedTransparency, setReducedTransparency, reducedMotion, setReducedMotion } = useOnly3UI()
  const tierLabel = useOpticalTierLabel()

  const [refraction, setRefraction] = useState(1.2)
  const [dispersion, setDispersion] = useState(0.24)
  const [blur, setBlur] = useState(4)
  const [tint, setTint] = useState(0.68)
  const [bendDepth, setBendDepth] = useState(0.62)
  const [tokenView, setTokenView] = useState<'semantic' | 'primitive' | 'swift'>('semantic')
  const [copiedSwift, setCopiedSwift] = useState(false)

  const swiftSnippet = `// Only3UI SwiftUI Parity (macOS 15–26)
.glassEffect(.regular.interactive(true), in: RoundedRectangle(cornerRadius: 20, style: .continuous))
// 减少透明度时自动回退：
if reduceTransparency {
    content.background(Only3Tokens.paper, in: shape)
           .overlay { shape.strokeBorder(Only3Tokens.hairline) }
}`

  return (
    <div className="o3-scroll h-full overflow-y-auto px-5 pt-2 pb-10">
      <div className="mx-auto flex max-w-[1220px] flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--o3-hairline)] pb-5">
          <div>
            <span className="text-[12px] font-semibold tracking-wider text-[var(--o3-accent)] uppercase">
              Optics & Token Lab
            </span>
            <h1 className="mt-1.5 mb-0 text-[26px] font-semibold tracking-[-0.03em] text-[var(--o3-ink)]">
              光学参数实验室与三层 Token 映射
            </h1>
            <p className="mt-1 mb-0 text-[13.5px] text-[var(--o3-ink-muted)]">
              实时调整玻璃折射率、色散、磨砂度与不透明度，同时验证 WebGL2 / SVG SDF / 系统材质三种渲染层级与无障碍回退。
            </p>
          </div>
          <GlassBadge tone="accent" dot>
            当前层级：{tierLabel}
          </GlassBadge>
        </header>

        {/* Live Optics Workbench */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[24px] border border-[var(--o3-hairline)] bg-[#eff4ff] p-8 dark:bg-[#131722]">
            {/* Sharp flat geometric shapes behind the glass so bending is unmistakable */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute top-6 left-8 size-36 rounded-full bg-[#1F5FE0]" />
              <div className="absolute right-10 bottom-8 size-44 rounded-full bg-[#5550D6]" />
              <div className="absolute bottom-14 left-1/3 h-24 w-48 rounded-[20px] bg-[#0D9488]" />
              <div className="absolute top-10 right-1/3 h-28 w-20 rounded-[14px] bg-[#F59E0B]" />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(15,23,42,0.08)_0,rgba(15,23,42,0.08)_1px,transparent_1px,transparent_32px)]" />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(15,23,42,0.08)_0,rgba(15,23,42,0.08)_1px,transparent_1px,transparent_32px)]" />
            </div>

            <GlassCard
              preset="card"
              radius={28}
              blur={blur}
              tint={tint}
              optics={{
                bendMode: 'bezel',
                refraction,
                dispersion,
                bendDepth,
                saturation: 1.55,
                frostMix: 0.9,
                frostEdge: 1,
                borderColor: '#ffffff',
                borderAlpha: 0.55,
                borderWidth: 1,
                dark: {
                  tintColor: '#232630',
                  tint,
                  borderColor: '#ffffff',
                  borderAlpha: 0.3,
                },
              }}
              className="relative z-10 w-full max-w-[368px] px-7 py-6.5"
            >
              <div className="text-[11px] font-semibold tracking-wide text-[var(--o3-accent)] uppercase">
                Live Optical Sample
              </div>
              <h2 className="mt-1 mb-0 text-[20px] font-semibold tracking-tight text-[var(--o3-ink)]">
                折射边缘与色散预览
              </h2>
              <p className="mt-2 mb-4 text-[12.5px] leading-[1.58] text-[var(--o3-ink-muted)]">
                观察卡片四角与边缘对背后蓝、紫、青、琥珀色块以及网格线的真实弯曲。切换右上角引擎模式可对比 WebGL2、SVG 与 CSS 材质。
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[var(--o3-ink)]">
                <span className="rounded-full bg-black/[0.06] px-2 py-0.5 dark:bg-white/[0.1]">refract={refraction.toFixed(2)}</span>
                <span className="rounded-full bg-black/[0.06] px-2 py-0.5 dark:bg-white/[0.1]">disp={dispersion.toFixed(2)}</span>
                <span className="rounded-full bg-black/[0.06] px-2 py-0.5 dark:bg-white/[0.1]">blur={blur}px</span>
              </div>
            </GlassCard>
          </div>

          <section className="flex flex-col gap-4 rounded-[22px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] p-5">
            <div>
              <div className="mb-2 text-[12px] font-semibold text-[var(--o3-ink)]">渲染引擎层级</div>
              <GlassSegments<Only3EngineMode>
                aria-label="渲染引擎"
                value={engine}
                onValueChange={setEngine}
                options={[
                  { value: 'webgl', label: 'WebGL2' },
                  { value: 'svg', label: 'SVG SDF' },
                  { value: 'material', label: '系统材质' },
                ]}
              />
            </div>

            <GlassSlider label="边缘折射强度" min={0} max={2.5} step={0.05} value={refraction} onChange={setRefraction} formatValue={(v) => v.toFixed(2)} />
            <GlassSlider label="色散分离" min={0} max={0.8} step={0.02} value={dispersion} onChange={setDispersion} formatValue={(v) => v.toFixed(2)} />
            <GlassSlider label="磨砂模糊" unit="px" min={0} max={14} step={1} value={blur} onChange={setBlur} />
            <GlassSlider label="着色不透明度" min={0.1} max={0.95} step={0.02} value={tint} onChange={setTint} formatValue={(v) => `${Math.round(v * 100)}%`} />
            <GlassSlider label="斜面深度" min={0.15} max={1} step={0.02} value={bendDepth} onChange={setBendDepth} formatValue={(v) => v.toFixed(2)} />

            <div className="mt-1 flex flex-col gap-2.5 border-t border-[var(--o3-hairline)] pt-3">
              <GlassSwitch checked={reducedTransparency} onCheckedChange={setReducedTransparency} label="模拟减少透明度（实色回退）" />
              <GlassSwitch checked={reducedMotion} onCheckedChange={setReducedMotion} label="模拟减弱动态效果" />
            </div>
          </section>
        </div>

        {/* 3-Layer Tokens + SwiftUI Parity */}
        <section className="rounded-[22px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--o3-hairline)] pb-4">
            <div>
              <h2 className="m-0 text-[16px] font-semibold text-[var(--o3-ink)]">三层 Design Tokens 与 SwiftUI 对等代码</h2>
              <p className="mt-1 mb-0 text-[12px] text-[var(--o3-ink-muted)]">
                单一真源 <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/[0.1]">tokens/tokens.json</code> 自动生成 <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/[0.1]">tokens/tokens.css</code> 与 <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/[0.1]">tokens/only3ui-swiftui.swift</code>。
              </p>
            </div>
            <div className="flex items-center gap-2">
              <GlassSegments
                aria-label="Token 视图"
                size="xs"
                value={tokenView}
                onValueChange={setTokenView}
                options={[
                  { value: 'semantic', label: 'Semantic' },
                  { value: 'primitive', label: 'Primitive' },
                  { value: 'swift', label: 'SwiftUI' },
                ]}
              />
              {tokenView === 'swift' && (
                <GlassButton
                  variant="clear"
                  size="xs"
                  icon={copiedSwift ? <Check /> : <Copy />}
                  onClick={() => {
                    navigator.clipboard?.writeText(swiftSnippet).catch(() => {})
                    setCopiedSwift(true)
                    window.setTimeout(() => setCopiedSwift(false), 1400)
                  }}
                >
                  {copiedSwift ? '已复制' : '复制'}
                </GlassButton>
              )}
            </div>
          </div>

          <div className="mt-4">
            {tokenView === 'swift' ? (
              <pre className="o3-scroll m-0 overflow-x-auto rounded-[14px] bg-black/[0.035] p-4 font-mono text-[12px] leading-[1.6] text-[var(--o3-ink)] dark:bg-white/[0.05]">
                {swiftSnippet}
              </pre>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {Object.entries(
                  tokenView === 'semantic' ? tokensData.semantic.light : tokensData.primitive.color,
                )
                  .slice(0, 12)
                  .map(([key, val]) => {
                    const colorStr =
                      typeof val === 'string'
                        ? val
                        : typeof val === 'object' && val && 'light' in val
                          ? String((val as { light: string }).light)
                          : '#1F5FE0'
                    return (
                      <div
                        key={key}
                        className="flex items-center gap-2.5 rounded-[12px] border border-[var(--o3-hairline)] p-2.5"
                      >
                        <span
                          className="size-8 shrink-0 rounded-[8px] border border-black/10"
                          style={{ background: colorStr }}
                        />
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[11px] font-semibold text-[var(--o3-ink)]">{key}</div>
                          <div className="truncate font-mono text-[10px] text-[var(--o3-ink-muted)]">{colorStr}</div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
