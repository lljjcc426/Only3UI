import { useState } from 'react'
import {
  Bell,
  Copy,
  Languages,
  List,
  Moon,
  Plus,
  Search,
  Sparkles,
  Sun,
  Type,
  Wand2,
} from 'lucide-react'
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupDivider,
  GlassCard,
  GlassCheckbox,
  GlassContextRing,
  GlassCounter,
  GlassDialog,
  GlassInput,
  GlassMenu,
  GlassSearchInput,
  GlassSegments,
  GlassSlider,
  GlassSvgLens,
  GlassSwitch,
  Only3Mark,
  useGlassToast,
} from '@/components'

/**
 * ComponentGallery — Interactive Only3UI Liquid Glass Asset Library showcase.
 * Flat-color geometric backdrops inside stages let the WebGL2 and SVG SDF lenses
 * visibly refract, bend edges, and split chromatic channels.
 */
export function ComponentGallery() {
  const { push } = useGlassToast()
  const [seg, setSeg] = useState<'pdf' | 'reflow' | 'bilingual' | 'zh'>('bilingual')
  const [switchA, setSwitchA] = useState(true)
  const [switchB, setSwitchB] = useState(false)
  const [checkA, setCheckA] = useState(true)
  const [checkB, setCheckB] = useState(false)
  const [sliderVal, setSliderVal] = useState(64)
  const [searchVal, setSearchVal] = useState('')
  const [emailVal, setEmailVal] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [extWin, setExtWin] = useState(false)

  const copyImport = (code: string, name: string) => {
    navigator.clipboard?.writeText(code).catch(() => {})
    push({ title: `已复制 ${name} 示例`, kind: 'success' })
  }

  return (
    <div className="o3-scroll h-full overflow-y-auto px-5 pt-2 pb-10">
      <div className="mx-auto flex max-w-[1220px] flex-col gap-6">
        {/* Hero strip */}
        <section className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--o3-hairline)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Only3Mark size={26} />
              <span className="text-[12px] font-semibold tracking-wider text-[var(--o3-accent)] uppercase">
                Only3UI Asset Library
              </span>
            </div>
            <h1 className="mt-2 mb-0 text-[28px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--o3-ink)]">
              Liquid Glass 组件素材库
            </h1>
            <p className="mt-1.5 mb-0 max-w-[660px] text-[13.5px] leading-[1.6] text-[var(--o3-ink-muted)]">
              融合 WebGL2 真实折射透镜（参考 bilalgursen/liquid-glass MIT）、SVG SDF 实时 DOM 折射镜（参考 samasante/liquid-glass MIT）与 Apple macOS 原生材质回退的三层架构。所有交互控件按动作用途命名，无额外重型 UI 依赖。
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <GlassBadge tone="accent">React 19</GlassBadge>
            <GlassBadge tone="indigo">WebGL2 Shader</GlassBadge>
            <GlassBadge tone="teal">SVG SDF</GlassBadge>
            <GlassBadge tone="success">Reduced Transparency Ready</GlassBadge>
          </div>
        </section>

        {/* Grid of Live Interactive Component Stages */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* 1. Press: GlassButton */}
          <StageCard
            verb="Press"
            title="GlassButton"
            swift="buttonStyle(.glass / .glassProminent)"
            desc="按压闪烁、弹性拉伸（pull）与 GlassSwap 模糊文字切换。"
            snippet={`<GlassButton variant="clear">默认玻璃</GlassButton>\n<GlassButton variant="prominent">主要操作</GlassButton>`}
            onCopy={() => copyImport('<GlassButton variant="prominent">主要操作</GlassButton>', 'GlassButton')}
            backdrop="cobalt"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassButton variant="clear">Clear 玻璃</GlassButton>
              <GlassButton variant="prominent" icon={<Sparkles />}>
                Prominent
              </GlassButton>
              <GlassButton variant="tinted" icon={<Plus />}>
                Tinted
              </GlassButton>
              <GlassButton variant="clear" size="icon" aria-label="切换主题">
                <Sun className="dark:hidden" />
                <Moon className="hidden dark:block" />
              </GlassButton>
            </div>
          </StageCard>

          {/* 2. Merge: GlassActionButton */}
          <StageCard
            verb="Merge"
            title="GlassActionButton"
            swift="Async Task Pill + Droplet"
            desc="尾部液滴在异步执行期间融入按钮主体，完成后弹性回归。"
            snippet={`<GlassActionButton idleLabel="测试连接" loadingLabel="测试中…" successLabel="已连接" onAction={ping} />`}
            onCopy={() => copyImport('<GlassActionButton idleLabel="测试连接" onAction={ping} />', 'GlassActionButton')}
            backdrop="indigo"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassActionButton
                variant="prominent"
                idleLabel="开始翻译"
                loadingLabel="翻译中…"
                successLabel="已完成"
                onAction={() => new Promise((r) => window.setTimeout(r, 1100))}
              />
              <GlassActionButton
                variant="clear"
                idleLabel="测试连接"
                loadingLabel="探测中…"
                successLabel="连接正常"
                onAction={() => new Promise((r) => window.setTimeout(r, 900))}
              />
            </div>
          </StageCard>

          {/* 3. Travel: GlassSegments */}
          <StageCard
            verb="Travel"
            title="GlassSegments"
            swift="GlassSegments + Spring Lens"
            desc="固定轨道，拖动折射透镜跨选项滑行，松开才触发切换，支持方向键。"
            snippet={`<GlassSegments aria-label="阅读模式" value={mode} onValueChange={setMode} options={[...]} />`}
            onCopy={() => copyImport('<GlassSegments aria-label="阅读模式" value={mode} onValueChange={setMode} options={opts} />', 'GlassSegments')}
            backdrop="teal"
          >
            <GlassSegments
              aria-label="阅读模式示例"
              itemWidth={58}
              value={seg}
              onValueChange={setSeg}
              options={[
                { value: 'pdf', label: 'PDF' },
                { value: 'reflow', label: '重排' },
                { value: 'bilingual', label: '双语' },
                { value: 'zh', label: '译文' },
              ]}
            />
          </StageCard>

          {/* 4. Share: GlassButtonGroup */}
          <StageCard
            verb="Share"
            title="GlassButtonGroup"
            swift="GlassEffectContainer(spacing: 5)"
            desc="多项关联操作共享一块液态玻璃主体，支持左右方向键漫游焦点。"
            snippet={`<GlassButtonGroup aria-label="工具栏">...</GlassButtonGroup>`}
            onCopy={() => copyImport('<GlassButtonGroup aria-label="工具栏">...</GlassButtonGroup>', 'GlassButtonGroup')}
            backdrop="stripes"
          >
            <GlassButtonGroup aria-label="工具栏演示">
              <GlassButton variant="ghost" size="sm" optical={false} icon={<List />}>
                目录
              </GlassButton>
              <GlassButton variant="ghost" size="sm" optical={false} icon={<Languages />}>
                翻译
              </GlassButton>
              <GlassButtonGroupDivider />
              <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="搜索">
                <Search />
              </GlassButton>
              <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="排版">
                <Type />
              </GlassButton>
            </GlassButtonGroup>
          </StageCard>

          {/* 5. Flip & Tick: Switch & Checkbox */}
          <StageCard
            verb="Flip / Tick"
            title="GlassSwitch & GlassCheckbox"
            swift="Toggle(.switch) / Glass Cap"
            desc="切换开关使用独立 WebGL2 透镜运行时，拖拽时滑块膨胀为透明玻璃球。"
            snippet={`<GlassSwitch checked={memory} onCheckedChange={setMemory} label="跨会话记忆" />`}
            onCopy={() => copyImport('<GlassSwitch checked={memory} onCheckedChange={setMemory} label="跨会话记忆" />', 'GlassSwitch')}
            backdrop="amber"
          >
            <div className="flex flex-col items-start gap-4 rounded-[18px] border border-white/60 bg-white/82 px-5 py-4 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/65">
              <div className="flex flex-wrap items-center gap-6">
                <GlassSwitch checked={switchA} onCheckedChange={setSwitchA} label="跨会话记忆" />
                <GlassSwitch checked={switchB} onCheckedChange={setSwitchB} label="自动联网" />
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <GlassCheckbox checked={checkA} onCheckedChange={setCheckA} label="同时翻译图表标注" />
                <GlassCheckbox checked={checkB} onCheckedChange={setCheckB} label="保留公式原图" />
              </div>
            </div>
          </StageCard>

          {/* 6. Slide & Roll: RangeSlider & Counter */}
          <StageCard
            verb="Slide / Roll"
            title="GlassSlider & GlassCounter"
            swift="Slider + monospacedDigit()"
            desc="按住滑块时缩略胶囊展开为广角折射透镜，右侧数字以鼓轮方式滚动过渡。"
            snippet={`<GlassSlider label="栏宽比例" min={20} max={100} value={v} onChange={setV} unit="%" />`}
            onCopy={() => copyImport('<GlassSlider label="栏宽比例" min={20} max={100} value={v} onChange={setV} unit="%" />', 'GlassSlider')}
            backdrop="cobalt"
          >
            <div className="flex w-full max-w-[290px] flex-col items-center gap-3">
              <div className="w-full rounded-[16px] border border-white/55 bg-white/75 px-4 py-2.5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/55">
                <GlassSlider label="栏宽比例" min={20} max={100} step={1} value={sliderVal} onChange={setSliderVal} unit="%" />
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/78 px-3.5 py-1 text-[11.5px] text-[var(--o3-ink-muted)] shadow-xs backdrop-blur-md dark:border-white/15 dark:bg-slate-900/60">
                <span>鼓轮计数</span>
                <span className="font-mono font-semibold text-[var(--o3-ink)]">
                  <GlassCounter value={sliderVal * 128} follow /> tokens
                </span>
              </div>
            </div>
          </StageCard>

          {/* 7. Type & Find: GlassInput */}
          <StageCard
            verb="Type / Find"
            title="GlassInput & GlassSearchInput"
            swift="Capsule Search + Shake Error"
            desc="输入内容后清除按钮弹性浮现；输入 illegal 时触发抖动和内联错误提示。"
            snippet={`<GlassSearchInput value={q} onChange={...} onClear={...} placeholder="搜索论文" />`}
            onCopy={() => copyImport('<GlassSearchInput value={q} onChange={...} onClear={...} />', 'GlassSearchInput')}
            backdrop="indigo"
          >
            <div className="flex w-full max-w-[300px] flex-col gap-3">
              <GlassSearchInput
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onClear={() => setSearchVal('')}
                placeholder="搜索论文、作者或公式"
              />
              <GlassInput
                pill={false}
                value={emailVal}
                onChange={(e) => setEmailVal(e.target.value)}
                onClear={() => setEmailVal('')}
                placeholder="输入 http://localhost:11434/v1 测试校验"
                error={emailVal.trim().toLowerCase() === 'bad' ? '请输入有效的服务地址' : undefined}
              />
            </div>
          </StageCard>

          {/* 8. Unfold / Rise / Arrive */}
          <StageCard
            verb="Unfold / Rise"
            title="Popover, Menu, Dialog & Toast"
            swift="popover / sheet / notification"
            desc="包含 AI4Paper 标志性的 ContextRing 上下文窗口仪表环、下拉菜单、弹窗和堆叠通知。"
            snippet={`<GlassContextRing usedTokens={42180} capacityTokens={256000} extendedCapacity={1000000} />`}
            onCopy={() => copyImport('<GlassContextRing usedTokens={42180} capacityTokens={256000} />', 'GlassContextRing')}
            backdrop="teal"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-white/50 bg-white/70 px-2.5 py-1 backdrop-blur-md dark:border-white/15 dark:bg-black/35">
                <span className="text-[11.5px] font-medium text-[var(--o3-ink-muted)]">窗口环</span>
                <GlassContextRing
                  usedTokens={42180}
                  capacityTokens={256000}
                  extendedCapacity={1000000}
                  usingExtended={extWin}
                  onToggleExtended={setExtWin}
                  omittedTurns={4}
                />
              </div>
              <GlassMenu
                width={180}
                items={[
                  { id: 'a', label: 'AI 翻译全文…', icon: <Languages />, onSelect: () => push({ title: '已触发 AI 翻译', kind: 'info' }) },
                  { id: 'b', label: '重新识别排版', icon: <Wand2 />, onSelect: () => push({ title: '本机重排已启动', kind: 'success' }) },
                ]}
                trigger={(_open, toggle) => (
                  <GlassButton variant="clear" size="sm" onClick={toggle}>
                    打开菜单
                  </GlassButton>
                )}
              />
              <GlassButton variant="clear" size="sm" onClick={() => setDialogOpen(true)}>
                打开弹窗
              </GlassButton>
              <GlassButton
                variant="prominent"
                size="sm"
                icon={<Bell />}
                onClick={() => push({ title: '已保存译文批次', description: '校验了 14 个数字与 3 个公式标记', kind: 'success' })}
              >
                发送通知
              </GlassButton>
            </div>
          </StageCard>

          {/* 9. Hold: GlassCard */}
          <StageCard
            verb="Hold"
            title="GlassCard"
            swift="glassEffect(.regular, in: RoundedRect)"
            desc="磨砂毛玻璃容器，边缘折射背后几何色块；减少透明度下自动回退至高对比实色。"
            snippet={`<GlassCard preset="card" radius={22} blur={5} className="p-5">...</GlassCard>`}
            onCopy={() => copyImport('<GlassCard preset="card" radius={22} blur={5}>...</GlassCard>', 'GlassCard')}
            backdrop="stripes"
          >
            <GlassCard preset="card" radius={22} blur={5} className="w-[260px] p-4">
              <div className="text-[11px] font-semibold tracking-wide text-[var(--o3-accent)] uppercase">Paper Project</div>
              <div className="mt-1 text-[14.5px] font-semibold text-[var(--o3-ink)]">Unified AR-Diffusion</div>
              <p className="mt-1 mb-0 text-[12px] leading-[1.45] text-[var(--o3-ink-muted)]">
                14 页 · 已译全文 · 3 段会话历史
              </p>
            </GlassCard>
          </StageCard>

          {/* 10. Loupe: GlassSvgLens */}
          <StageCard
            verb="Inspect"
            title="GlassSvgLens (Tier 2)"
            swift="SDF <feDisplacementMap> RGB Split"
            desc="默认停驻在公式上方展示温和的边缘色散，移动鼠标即可实时追踪并折射任意文本与符号。"
            snippet={`<GlassSvgLens size={96} dispersion={0.22}>...</GlassSvgLens>`}
            onCopy={() => copyImport('<GlassSvgLens size={96} dispersion={0.22}>...</GlassSvgLens>', 'GlassSvgLens')}
            backdrop="plain"
          >
            <GlassSvgLens
              enabled
              size={92}
              dispersion={0.22}
              strength={0.032}
              restingCenter={{ x: 0.56, y: 0.45 }}
              className="relative w-full rounded-[16px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] px-5 py-9 text-center"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(31,95,224,0.05)_0,rgba(31,95,224,0.05)_1px,transparent_1px,transparent_22px)]" />
              <div className="relative z-10 font-serif text-[23px] font-semibold tracking-tight text-[var(--o3-ink)]">
                ℒ = ℒ<sub className="text-[13px]">MTP</sub> + α · ℒ<sub className="text-[13px]">NTP</sub>
              </div>
              <div className="relative z-10 mt-2 font-mono text-[11px] text-[var(--o3-ink-muted)]">
                Move cursor here to bend live DOM text
              </div>
              <div className="relative z-10 mt-3.5 flex justify-center gap-2.5">
                <span className="h-3 w-12 rounded-full bg-[#1F5FE0]" />
                <span className="h-3 w-12 rounded-full bg-[#5550D6]" />
                <span className="h-3 w-12 rounded-full bg-[#0D9488]" />
                <span className="h-3 w-12 rounded-full bg-[#D97706]" />
              </div>
              <span className="pointer-events-none absolute right-2.5 bottom-2 z-20 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-medium text-[var(--o3-ink-muted)] dark:bg-white/[0.1]">
                实时折射
              </span>
            </GlassSvgLens>
          </StageCard>
        </div>
      </div>

      <GlassDialog open={dialogOpen} onOpenChange={setDialogOpen} width={440} ariaLabel="示例弹窗">
        <div className="flex flex-col gap-3 p-6">
          <h3 className="m-0 text-[17px] font-semibold text-[var(--o3-ink)]">确认重新识别全文排版？</h3>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
            「重新识别」会沿用原文相同段落的译文，并在本机重新解析图文坐标与公式编号，不消耗模型额度。
          </p>
          <div className="mt-2 flex justify-end gap-2">
            <GlassButton variant="subtle" size="sm" optical={false} onClick={() => setDialogOpen(false)}>
              取消
            </GlassButton>
            <GlassButton
              variant="prominent"
              size="sm"
              onClick={() => {
                setDialogOpen(false)
                push({ title: '已启动本机重排（示例）', kind: 'success' })
              }}
            >
              重新识别
            </GlassButton>
          </div>
        </div>
      </GlassDialog>
    </div>
  )
}

function StageCard({
  verb,
  title,
  swift,
  desc,
  snippet,
  onCopy,
  backdrop,
  children,
}: {
  verb: string
  title: string
  swift: string
  desc: string
  snippet: string
  onCopy: () => void
  backdrop: 'cobalt' | 'indigo' | 'teal' | 'stripes' | 'amber' | 'plain'
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
      <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden p-6">
        <StageBackdrop variant={backdrop} />
        <div className="relative z-10 flex w-full items-center justify-center">{children}</div>
      </div>
      <div className="flex flex-col gap-2 border-t border-[var(--o3-hairline)] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GlassBadge tone="accent">{verb}</GlassBadge>
            <h2 className="m-0 text-[15px] font-semibold text-[var(--o3-ink)]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-black/[0.045] px-2 py-0.5 text-[11px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08]"
            title={snippet}
          >
            <Copy className="size-3" />
            复制用法
          </button>
        </div>
        <p className="m-0 text-[12.5px] leading-[1.5] text-[var(--o3-ink-muted)]">{desc}</p>
        <div className="flex items-center justify-between text-[11px] text-[var(--o3-ink-muted)]">
          <code className="font-mono">SwiftUI: {swift}</code>
        </div>
      </div>
    </section>
  )
}

/**
 * Pure flat-color DOM backdrops so WebGL2 dom-snapshot & SVG filters refract sharp color boundaries.
 */
function StageBackdrop({ variant }: { variant: 'cobalt' | 'indigo' | 'teal' | 'stripes' | 'amber' | 'plain' }) {
  if (variant === 'plain') return null
  if (variant === 'stripes') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex">
        {['#1F5FE0', '#3B82F6', '#0EA5E9', '#14B8A6', '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B'].map((c, i) => (
          <div key={i} className="h-full flex-1" style={{ backgroundColor: c, opacity: 0.24 }} />
        ))}
      </div>
    )
  }
  const palettes = {
    cobalt: ['#1F5FE0', '#38BDF8', '#E0ECFF'],
    indigo: ['#5550D6', '#818CF8', '#EEF2FF'],
    teal: ['#0D9488', '#2DD4BF', '#ECFDF5'],
    amber: ['#D97706', '#FBBF24', '#FFFBEB'],
  }
  const [c1, c2, c3] = palettes[variant]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 dark:opacity-55" style={{ backgroundColor: c3 }}>
      <div className="absolute -top-10 -left-10 size-44 rounded-full" style={{ backgroundColor: c1, opacity: 0.72 }} />
      <div className="absolute -right-8 -bottom-10 size-48 rounded-full" style={{ backgroundColor: c2, opacity: 0.72 }} />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(15,23,42,0.06)_0,rgba(15,23,42,0.06)_1px,transparent_1px,transparent_28px)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(15,23,42,0.06)_0,rgba(15,23,42,0.06)_1px,transparent_1px,transparent_28px)]" />
    </div>
  )
}
