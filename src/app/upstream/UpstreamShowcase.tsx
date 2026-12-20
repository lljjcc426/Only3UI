import { useState } from 'react'
import { GlassStyles } from '@/vendor/liquid-glass/glass-layer'
import { BilalgursenShowcase } from './BilalgursenShowcase'
import { RdevShowcase, SamasanteShowcase } from './OtherLibsShowcase'

type SourceFilter = 'all' | 'bilalgursen' | 'samasante' | 'rdev'

const FILTERS: { id: SourceFilter; label: string; count: number }[] = [
  { id: 'all', label: '全部开源套件', count: 22 },
  { id: 'bilalgursen', label: 'bilalgursen/liquid-glass', count: 19 },
  { id: 'samasante', label: 'samasante/liquid-glass', count: 2 },
  { id: 'rdev', label: 'rdev/liquid-glass-react', count: 1 },
]

export function UpstreamShowcase() {
  const [filter, setFilter] = useState<SourceFilter>('all')

  return (
    <div className="o3-scroll h-full overflow-y-auto bg-[var(--o3-canvas)]">
      <GlassStyles />
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-7 px-6 py-7">
        <div className="flex flex-col gap-4 border-b border-[var(--o3-hairline)]/80 pb-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-[22px] font-semibold tracking-[-0.025em] text-[var(--o3-ink)]">开源原版液态玻璃库</h1>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--o3-ink-muted)]">
              完整迁入 3 个 MIT 开源项目源码至 <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11.5px] dark:bg-white/[0.09]">src/vendor/</code>
              ，保留原始版权声明与独立运行时：涵盖 WebGL2 DOM 快照引擎（bilalgursen/liquid-glass，同时内置 glimm、Distortion Waves 与 glisse 倒角）、跨浏览器 SDF 放大镜（samasante/liquid-glass）与弹性色差胶囊（rdev/liquid-glass-react）。
            </p>
            <p className="mt-1 text-[11.5px] text-[var(--o3-ink-muted)]/80">
              注：此处直接挂载原版未改动的 vendor 组件以保留完整上游行为；顶部「减少透明度 / 减弱动态」开关主要作用于「组件素材库」中的 Only3UI 封装组件。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="按开源仓库筛选">
            {FILTERS.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                    active
                      ? 'bg-[#007AFF] text-white shadow-[0_1px_2px_rgba(0,122,255,0.28)] dark:bg-[#0A84FF]'
                      : 'border border-[var(--o3-hairline)] bg-[var(--o3-paper)] text-[var(--o3-ink-muted)] hover:bg-black/[0.04] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.08]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={`text-[10.5px] tabular-nums ${active ? 'text-white/80' : 'opacity-65'}`}>{item.count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {(filter === 'all' || filter === 'bilalgursen') && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">
                bilalgursen/liquid-glass <span className="ml-1.5 text-[12px] font-normal text-[var(--o3-ink-muted)]">MIT · 41 文件原样迁入</span>
              </h2>
              <a
                href="https://liquidglass.onemorethink.dev/docs"
                target="_blank"
                rel="noreferrer"
                className="text-[12px] text-[#007AFF] hover:underline dark:text-[#0A84FF]"
              >
                上游文档 ↗
              </a>
            </div>
            <BilalgursenShowcase />
          </div>
        )}

        {(filter === 'all' || filter === 'samasante') && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">
                samasante/liquid-glass <span className="ml-1.5 text-[12px] font-normal text-[var(--o3-ink-muted)]">MIT · 零依赖 SVG SDF + WebGL 视频透镜</span>
              </h2>
              <a
                href="https://github.com/samasante/liquid-glass"
                target="_blank"
                rel="noreferrer"
                className="text-[12px] text-[#007AFF] hover:underline dark:text-[#0A84FF]"
              >
                GitHub ↗
              </a>
            </div>
            <SamasanteShowcase />
          </div>
        )}

        {(filter === 'all' || filter === 'rdev') && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">
                rdev/liquid-glass-react <span className="ml-1.5 text-[12px] font-normal text-[var(--o3-ink-muted)]">MIT · 弹性色差 SVG 位移胶囊</span>
              </h2>
              <a
                href="https://github.com/rdev/liquid-glass-react"
                target="_blank"
                rel="noreferrer"
                className="text-[12px] text-[#007AFF] hover:underline dark:text-[#0A84FF]"
              >
                GitHub ↗
              </a>
            </div>
            <RdevShowcase />
          </div>
        )}
      </div>
    </div>
  )
}
