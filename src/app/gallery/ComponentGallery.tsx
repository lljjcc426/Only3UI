import { useState } from 'react'
import {
  Bell,
  BookOpen,
  Compass,
  Copy,
  FileText,
  Folder,
  Languages,
  Layers,
  List,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  Sun,
  Type,
  Wand2,
} from 'lucide-react'
import {
  GlassAccordion,
  GlassActionButton,
  GlassAvatar,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupDivider,
  GlassCard,
  GlassCarousel,
  GlassCheckbox,
  GlassChip,
  GlassContextRing,
  GlassCounter,
  GlassDialog,
  GlassDock,
  GlassDrawer,
  GlassInput,
  GlassMenu,
  GlassProgress,
  GlassRefractiveBadge,
  GlassSearchInput,
  GlassSegments,
  GlassSelect,
  GlassSlider,
  GlassSlideToConfirm,
  GlassSplitPane,
  GlassStepper,
  GlassSvgLens,
  GlassSwap,
  GlassSwitch,
  GlassTabs,
  GlassTooltip,
  Only3Mark,
  useGlassToast,
} from '@/components'
import { cn } from '@/lib/cn'

type CategoryId = 'all' | 'buttons' | 'navigation' | 'inputs' | 'surfaces' | 'overlays' | 'motion'

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: '全部组件' },
  { id: 'buttons', label: '按钮与操作' },
  { id: 'navigation', label: '导航与切换' },
  { id: 'inputs', label: '表单与输入' },
  { id: 'surfaces', label: '卡片与容器' },
  { id: 'overlays', label: '浮层与反馈' },
  { id: 'motion', label: '动效与光学' },
]

interface StageDef {
  id: string
  category: Exclude<CategoryId, 'all'>
  verb: string
  title: string
  swift: string
  desc: string
  snippet: string
  backdrop: 'cobalt' | 'indigo' | 'teal' | 'stripes' | 'amber' | 'plain'
  render: () => React.ReactNode
}

/**
 * ComponentGallery — Primary landing view of Only3UI.
 * Standalone, motion-rich Liquid Glass UI asset catalog organized by category.
 */
export function ComponentGallery() {
  const { push } = useGlassToast()
  const [cat, setCat] = useState<CategoryId>('all')
  const [seg, setSeg] = useState<'pdf' | 'reflow' | 'bilingual' | 'zh'>('bilingual')
  const [tabPill, setTabPill] = useState<'overview' | 'tokens' | 'motion'>('overview')
  const [tabLine, setTabLine] = useState<'all' | 'active' | 'archived'>('active')
  const [selectVal, setSelectVal] = useState<'gpt' | 'claude' | 'deepseek'>('gpt')
  const [switchA, setSwitchA] = useState(true)
  const [switchB, setSwitchB] = useState(false)
  const [checkA, setCheckA] = useState(true)
  const [checkB, setCheckB] = useState(false)
  const [sliderVal, setSliderVal] = useState(64)
  const [stepperVal, setStepperVal] = useState(16)
  const [progVal, setProgVal] = useState(68)
  const [searchVal, setSearchVal] = useState('')
  const [inputVal, setInputVal] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [extWin, setExtWin] = useState(false)
  const [swapToggle, setSwapToggle] = useState(false)
  const [chips, setChips] = useState(['P1 · 第 6 页', '@公式 (9)', 'α 加权系数'])

  const copySnippet = (code: string, name: string) => {
    navigator.clipboard?.writeText(code).catch(() => {})
    push({ title: `已复制 ${name} 用法`, kind: 'success' })
  }

  const stages: StageDef[] = [
    // ── BUTTONS & ACTIONS ──
    {
      id: 'button',
      category: 'buttons',
      verb: 'Press',
      title: 'GlassButton',
      swift: 'buttonStyle(.glass / .glassProminent)',
      desc: '6 种变体（Clear / Prominent / Tinted / Subtle / Ghost / Danger），支持按压光闪、弹性拖拽 pull 与加载状态。',
      snippet: `<GlassButton variant="clear">Clear</GlassButton>\n<GlassButton variant="prominent" icon={<Sparkles />}>Prominent</GlassButton>`,
      backdrop: 'cobalt',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <GlassButton variant="clear">Clear</GlassButton>
          <GlassButton variant="prominent" icon={<Sparkles />}>Prominent</GlassButton>
          <GlassButton variant="tinted" icon={<Plus />}>Tinted</GlassButton>
          <GlassButton variant="subtle">Subtle</GlassButton>
          <GlassButton variant="ghost">Ghost</GlassButton>
          <GlassButton variant="danger">Danger</GlassButton>
          <GlassButton variant="clear" loading>加载中</GlassButton>
          <GlassButton variant="clear" size="icon" aria-label="切换主题">
            <Sun className="dark:hidden" />
            <Moon className="hidden dark:block" />
          </GlassButton>
        </div>
      ),
    },
    {
      id: 'action-button',
      category: 'buttons',
      verb: 'Merge',
      title: 'GlassActionButton',
      swift: 'Async Droplet Action Pill',
      desc: '异步操作按钮，执行期间尾部液滴平滑融入主体并显示状态图标，结束后弹性复原。',
      snippet: `<GlassActionButton idleLabel="开始翻译" loadingLabel="翻译中…" successLabel="已完成" onAction={run} />`,
      backdrop: 'indigo',
      render: () => (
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
      ),
    },
    {
      id: 'slide-to-confirm',
      category: 'buttons',
      verb: 'Drag',
      title: 'GlassSlideToConfirm',
      swift: 'WebGL2 Refracting Slide Track',
      desc: '来自 bilalgursen/liquid-glass 的 WebGL2 速度拉伸透镜：拖到终点确认，半途松手弹簧回弹，含高光扫过动效。',
      snippet: `<GlassSlideToConfirm successLabel="已发送" resetAfter={2000} onConfirm={send}>滑动确认发送</GlassSlideToConfirm>`,
      backdrop: 'teal',
      render: () => (
        <div className="w-full max-w-[340px]">
          <GlassSlideToConfirm
            size="md"
            resetAfter={2200}
            pendingLabel="发送中…"
            successLabel="已确认"
            fillClassName="bg-[#1F5FE0] text-white"
            onConfirm={() => new Promise((r) => window.setTimeout(r, 700))}
          >
            滑动确认翻译全文
          </GlassSlideToConfirm>
        </div>
      ),
    },
    {
      id: 'button-group',
      category: 'buttons',
      verb: 'Share',
      title: 'GlassButtonGroup',
      swift: 'GlassEffectContainer(spacing: 5)',
      desc: '多项关联操作共享一块液态玻璃主体，支持左右方向键漫游焦点。',
      snippet: `<GlassButtonGroup aria-label="工具栏">...</GlassButtonGroup>`,
      backdrop: 'stripes',
      render: () => (
        <GlassButtonGroup aria-label="工具栏演示">
          <GlassButton variant="ghost" size="sm" optical={false} icon={<List />}>目录</GlassButton>
          <GlassButton variant="ghost" size="sm" optical={false} icon={<Languages />}>翻译</GlassButton>
          <GlassButtonGroupDivider />
          <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="搜索"><Search /></GlassButton>
          <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="排版"><Type /></GlassButton>
        </GlassButtonGroup>
      ),
    },

    // ── NAVIGATION ──
    {
      id: 'segments',
      category: 'navigation',
      verb: 'Travel',
      title: 'GlassSegments',
      swift: 'GlassSegments + Spring Lens',
      desc: '固定轨道，按住拖动折射透镜跨选项滑行并轻微拉伸，松开才提交选择。',
      snippet: `<GlassSegments aria-label="阅读模式" value={mode} onValueChange={setMode} options={[...]} />`,
      backdrop: 'teal',
      render: () => (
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
      ),
    },
    {
      id: 'tabs',
      category: 'navigation',
      verb: 'Travel',
      title: 'GlassTabs',
      swift: 'Sliding Lens / Underline Tabs',
      desc: '同时提供折射胶囊透镜模式（pill）与极简滑动下划线模式（underline）。',
      snippet: `<GlassTabs variant="pill" items={items} value={tab} onValueChange={setTab} aria-label="导航" />`,
      backdrop: 'cobalt',
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <GlassTabs
            aria-label="胶囊标签"
            variant="pill"
            value={tabPill}
            onValueChange={setTabPill}
            items={[
              { value: 'overview', label: '概览' },
              { value: 'tokens', label: 'Tokens' },
              { value: 'motion', label: '动效' },
            ]}
          />
          <div className="rounded-xl bg-white/80 px-3 pt-1 backdrop-blur-md dark:bg-slate-900/60">
            <GlassTabs
              aria-label="下划线标签"
              variant="underline"
              value={tabLine}
              onValueChange={setTabLine}
              items={[
                { value: 'all', label: '全部' },
                { value: 'active', label: '进行中' },
                { value: 'archived', label: '已归档' },
              ]}
            />
          </div>
        </div>
      ),
    },
    {
      id: 'dock',
      category: 'navigation',
      verb: 'Float',
      title: 'GlassDock',
      swift: 'macOS Magnification Dock',
      desc: '鼠标扫过图标时，当前及邻近图标按弹簧曲线逐级放大并浮起标签。',
      snippet: `<GlassDock items={dockItems} />`,
      backdrop: 'indigo',
      render: () => (
        <GlassDock
          items={[
            { id: 'home', label: '工作台', icon: <Compass />, active: true, onClick: () => push({ title: '工作台' }) },
            { id: 'doc', label: '阅读器', icon: <FileText />, badge: 2, onClick: () => push({ title: '阅读器' }) },
            { id: 'lib', label: '书库', icon: <BookOpen />, onClick: () => push({ title: '书库' }) },
            { id: 'dir', label: '项目', icon: <Folder />, onClick: () => push({ title: '项目' }) },
            { id: 'set', label: '设置', icon: <Settings />, onClick: () => push({ title: '设置' }) },
          ]}
        />
      ),
    },

    // ── INPUTS & CONTROLS ──
    {
      id: 'input',
      category: 'inputs',
      verb: 'Type / Find',
      title: 'GlassInput & GlassSearchInput',
      swift: 'Capsule Search + Shake Error',
      desc: '输入内容后清除按钮弹性浮现；输入 bad 可预览抖动校验与内联错误提示。',
      snippet: `<GlassSearchInput value={q} onChange={...} onClear={...} placeholder="搜索论文" />`,
      backdrop: 'indigo',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col gap-3">
          <GlassSearchInput
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onClear={() => setSearchVal('')}
            placeholder="搜索论文、作者或公式"
          />
          <GlassInput
            pill={false}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onClear={() => setInputVal('')}
            placeholder="输入 bad 测试校验抖动"
            error={inputVal.trim().toLowerCase() === 'bad' ? '请输入有效的服务地址' : undefined}
          />
        </div>
      ),
    },
    {
      id: 'select',
      category: 'inputs',
      verb: 'Stretch',
      title: 'GlassSelect',
      swift: 'Menu Picker + Glass Unfold',
      desc: '玻璃下拉选择器，弹层带轻微模糊上升动效与选中勾标，支持 Escape 关闭。',
      snippet: `<GlassSelect label="推理模型" options={opts} value={v} onValueChange={setV} />`,
      backdrop: 'teal',
      render: () => (
        <div className="pb-20">
          <GlassSelect
            label="模型选择"
            value={selectVal}
            onValueChange={setSelectVal}
            options={[
              { value: 'gpt', label: 'GPT-5.4 Codex', hint: '推荐' },
              { value: 'claude', label: 'Claude Sonnet', hint: '200K' },
              { value: 'deepseek', label: 'DeepSeek-R1', hint: '推理' },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'switch-checkbox',
      category: 'inputs',
      verb: 'Flip / Tick',
      title: 'GlassSwitch & GlassCheckbox',
      swift: 'Toggle(.switch) / Glass Cap',
      desc: '开关拖拽时滑块膨胀为 WebGL2 透明折射球；复选框带顶部镜面高光与缩放勾选动效。',
      snippet: `<GlassSwitch checked={on} onCheckedChange={setOn} label="跨会话记忆" />`,
      backdrop: 'amber',
      render: () => (
        <div className="flex flex-col items-start gap-4 rounded-[18px] border border-white/60 bg-white/82 px-5 py-4 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/65">
          <div className="flex flex-wrap items-center gap-6">
            <GlassSwitch checked={switchA} onCheckedChange={setSwitchA} label="跨会话记忆" />
            <GlassSwitch checked={switchB} onCheckedChange={setSwitchB} label="自动联网" />
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <GlassCheckbox checked={checkA} onCheckedChange={setCheckA} label="翻译图表标注" />
            <GlassCheckbox checked={checkB} onCheckedChange={setCheckB} label="保留公式原图" />
          </div>
        </div>
      ),
    },
    {
      id: 'slider-stepper',
      category: 'inputs',
      verb: 'Slide / Step',
      title: 'GlassSlider & GlassStepper',
      swift: 'Slider + Drum Stepper',
      desc: '按住滑块展开折射广角透镜，搭配鼓轮滚动数字（GlassCounter）与步进器。',
      snippet: `<GlassSlider label="栏宽比例" min={20} max={100} value={v} onChange={setV} unit="%" />`,
      backdrop: 'cobalt',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col items-center gap-3">
          <div className="w-full rounded-[16px] border border-white/55 bg-white/76 px-4 py-2.5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/55">
            <GlassSlider label="栏宽比例" min={20} max={100} step={1} value={sliderVal} onChange={setSliderVal} unit="%" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassStepper label="字号" unit="px" min={12} max={24} value={stepperVal} onChange={setStepperVal} />
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-white/80 px-3 py-1 text-[11px] font-mono text-[var(--o3-ink)] backdrop-blur-md dark:border-white/15 dark:bg-slate-900/60">
              <GlassCounter value={sliderVal * 128} follow /> tk
            </div>
          </div>
        </div>
      ),
    },

    // ── CARDS & SURFACES ──
    {
      id: 'card',
      category: 'surfaces',
      verb: 'Hold',
      title: 'GlassCard',
      swift: 'glassEffect(.regular, in: RoundedRect)',
      desc: '磨砂毛玻璃容器，边缘弯曲背后色带，减少透明度下自动切换高对比实底。',
      snippet: `<GlassCard preset="card" radius={22} blur={5} className="p-5">...</GlassCard>`,
      backdrop: 'stripes',
      render: () => (
        <GlassCard preset="card" radius={22} blur={5} className="w-[260px] p-4">
          <div className="text-[11px] font-semibold tracking-wide text-[var(--o3-accent)] uppercase">Paper Project</div>
          <div className="mt-1 text-[14.5px] font-semibold text-[var(--o3-ink)]">Unified AR-Diffusion</div>
          <p className="mt-1 mb-0 text-[12px] leading-[1.45] text-[var(--o3-ink-muted)]">14 页 · 已译全文 · 3 段会话历史</p>
        </GlassCard>
      ),
    },
    {
      id: 'accordion',
      category: 'surfaces',
      verb: 'Part',
      title: 'GlassAccordion',
      swift: 'Parting Glass Tiles',
      desc: '展开时玻璃瓦片相互推开、圆角增大，内容从轻微模糊弹性展开至清晰。',
      snippet: `<GlassAccordion items={items} defaultOpenIds={['1']} />`,
      backdrop: 'cobalt',
      render: () => (
        <div className="w-full max-w-[340px]">
          <GlassAccordion
            defaultOpenIds={['a1']}
            items={[
              {
                id: 'a1',
                title: 'AI 重排与公式解析',
                subtitle: '本机 Vision + 文字层坐标',
                content: '优先读取 PDF 文字层坐标还原矩阵与上下标，不消耗外部模型额度。',
              },
              {
                id: 'a2',
                title: '跨会话记忆隔离',
                subtitle: '默认关闭 · 按需 @ 引用',
                content: '仅本轮显式授权的会话对模型可见，避免多项目上下文串扰。',
              },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'carousel',
      category: 'surfaces',
      verb: 'Browse',
      title: 'GlassCarousel',
      swift: 'Glass Card Reel',
      desc: '横向玻璃卡片转盘，当前卡片居中放大，相邻卡片按弹簧缩放淡出。',
      snippet: `<GlassCarousel items={slides} />`,
      backdrop: 'indigo',
      render: () => (
        <GlassCarousel
          items={[
            {
              id: 'c1',
              content: (
                <GlassCard preset="card" radius={20} blur={8} className="p-4">
                  <div className="text-[10.5px] font-semibold text-[var(--o3-accent)]">PAPER 01</div>
                  <div className="mt-1 text-[14px] font-semibold text-[var(--o3-ink)]">Unified AR-Diffusion</div>
                  <div className="mt-1 text-[11.5px] text-[var(--o3-ink-muted)]">多模态词元统一训练目标</div>
                </GlassCard>
              ),
            },
            {
              id: 'c2',
              content: (
                <GlassCard preset="card" radius={20} blur={8} className="p-4">
                  <div className="text-[10.5px] font-semibold text-indigo-500">PAPER 02</div>
                  <div className="mt-1 text-[14px] font-semibold text-[var(--o3-ink)]">Sparse PAR</div>
                  <div className="mt-1 text-[11.5px] text-[var(--o3-ink-muted)]">成对对齐正则化缓解漂移</div>
                </GlassCard>
              ),
            },
            {
              id: 'c3',
              content: (
                <GlassCard preset="card" radius={20} blur={8} className="p-4">
                  <div className="text-[10.5px] font-semibold text-teal-600">SAMPLE</div>
                  <div className="mt-1 text-[14px] font-semibold text-[var(--o3-ink)]">Average Pooling</div>
                  <div className="mt-1 text-[11.5px] text-[var(--o3-ink-muted)]">4×4 棋盘空间信息损失实验</div>
                </GlassCard>
              ),
            },
          ]}
        />
      ),
    },
    {
      id: 'split-drawer',
      category: 'surfaces',
      verb: 'Resize / Slide',
      title: 'GlassSplitPane & GlassDrawer',
      swift: 'HSplitView / Sheet Drawer',
      desc: '可拖拽 macOS 分栏分隔条（悬停显现胶囊手柄）与侧滑液态玻璃检查器抽屉。',
      snippet: `<GlassSplitPane left={chat} right={reader} />\n<GlassDrawer open={open} onOpenChange={setOpen} title="检查器">...</GlassDrawer>`,
      backdrop: 'teal',
      render: () => (
        <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
          <div className="h-[104px] w-full overflow-hidden rounded-[16px] border border-white/55 bg-white/65 p-1.5 backdrop-blur-md dark:border-white/15 dark:bg-slate-900/50">
            <GlassSplitPane
              defaultRatio={0.44}
              left={
                <div className="flex h-full items-center justify-center rounded-[12px] bg-[var(--o3-accent-soft)] text-[12px] font-medium text-[var(--o3-accent)]">
                  对话区（拖中缝）
                </div>
              }
              right={
                <div className="flex h-full items-center justify-center rounded-[12px] bg-white/90 text-[12px] font-medium text-[var(--o3-ink)] dark:bg-white/10">
                  论文阅读器
                </div>
              }
            />
          </div>
          <GlassButton variant="clear" size="sm" onClick={() => setDrawerOpen(true)}>
            打开侧滑检查器抽屉
          </GlassButton>
        </div>
      ),
    },

    // ── OVERLAYS & FEEDBACK ──
    {
      id: 'overlays',
      category: 'overlays',
      verb: 'Unfold / Rise',
      title: 'Popover, Menu, Tooltip, Dialog & Toast',
      swift: 'popover / menu / sheet / notification',
      desc: '完整浮层家族：AI4Paper 上下文仪表环、快捷菜单、悬停快捷键气泡、模态窗与堆叠通知。',
      snippet: `<GlassTooltip label="新建对话" shortcut="⌘N"><GlassButton>...</GlassButton></GlassTooltip>`,
      backdrop: 'teal',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/55 bg-white/76 px-2.5 py-1 backdrop-blur-md dark:border-white/15 dark:bg-black/35">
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
          <GlassTooltip label="快捷键提示" shortcut="⌘K">
            <GlassButton variant="clear" size="sm">悬停提示</GlassButton>
          </GlassTooltip>
          <GlassMenu
            width={180}
            items={[
              { id: 'a', label: 'AI 翻译全文…', icon: <Languages />, shortcut: '⌘T', onSelect: () => push({ title: '已触发 AI 翻译', kind: 'info' }) },
              { id: 'b', label: '重新识别排版', icon: <Wand2 />, onSelect: () => push({ title: '本机重排已启动', kind: 'success' }) },
            ]}
            trigger={(_open, toggle) => <GlassButton variant="clear" size="sm" onClick={toggle}>打开菜单</GlassButton>}
          />
          <GlassButton variant="clear" size="sm" onClick={() => setDialogOpen(true)}>弹窗</GlassButton>
          <GlassButton
            variant="prominent"
            size="sm"
            icon={<Bell />}
            onClick={() => push({ title: '已保存译文批次', description: '校验了 14 个数字与 3 个公式标记', kind: 'success' })}
          >
            通知
          </GlassButton>
        </div>
      ),
    },
    {
      id: 'progress',
      category: 'overlays',
      verb: 'Measure',
      title: 'GlassProgress',
      swift: 'ProgressView(.linear)',
      desc: '内凹玻璃轨道进度条，支持确定进度（可调节）与不确定流光扫描动画。',
      snippet: `<GlassProgress label="全文翻译进度" value={68} />\n<GlassProgress indeterminate />`,
      backdrop: 'cobalt',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col gap-3 rounded-[18px] border border-white/55 bg-white/80 p-4 backdrop-blur-md dark:border-white/15 dark:bg-slate-900/55">
          <GlassProgress label="全文翻译进度" value={progVal} />
          <GlassProgress label="正在解析图文坐标…" indeterminate tone="warning" />
          <div className="flex justify-end gap-1.5">
            <GlassButton variant="subtle" size="xs" optical={false} onClick={() => setProgVal((v) => Math.max(0, v - 15))}>-15%</GlassButton>
            <GlassButton variant="subtle" size="xs" optical={false} onClick={() => setProgVal((v) => Math.min(100, v + 15))}>+15%</GlassButton>
          </div>
        </div>
      ),
    },
    {
      id: 'chips-badges',
      category: 'overlays',
      verb: 'Flow / Tag',
      title: 'GlassBadge, Chip & Avatar',
      swift: 'Capsule Tags + Status Avatar',
      desc: '含静态玻璃徽章（GlassBadge）、流动折射徽章（GlassRefractiveBadge，以连续跑马灯方式滚动）、可移除引用标签与在线状态头像。',
      snippet: `<GlassRefractiveBadge>New</GlassRefractiveBadge>\n<GlassChip tone="accent" onRemove={...}>P1 · 第 6 页</GlassChip>`,
      backdrop: 'stripes',
      render: () => (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassBadge tone="accent" dot>WebGL2</GlassBadge>
            <GlassBadge tone="indigo">Spring</GlassBadge>
            <GlassBadge tone="success">已译全文</GlassBadge>
            <GlassAvatar initials="AI" status="online" size={34} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassRefractiveBadge className="w-[88px] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
              New
            </GlassRefractiveBadge>
            <span className="text-[11px] text-[var(--o3-ink-muted)]">流动折射字幕（悬停加速）</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {chips.map((c) => (
              <GlassChip key={c} tone="accent" onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}>
                {c}
              </GlassChip>
            ))}
            {chips.length === 0 && (
              <GlassButton variant="subtle" size="xs" optical={false} onClick={() => setChips(['P1 · 第 6 页', '@公式 (9)', 'α 加权系数'])}>
                恢复标签
              </GlassButton>
            )}
          </div>
        </div>
      ),
    },

    // ── MOTION & OPTICS ──
    {
      id: 'motion-lab',
      category: 'motion',
      verb: 'Animate',
      title: '动效原语（GlassSwap / Shimmer / Spring）',
      swift: 'contentTransition / spring()',
      desc: '展示文字逐字模糊切换（GlassSwap）、扫光文字动效（o3-text-shimmer）与按键弹性拖拽反馈。',
      snippet: `<GlassSwap>{saved ? '已保存' : '点击切换'}</GlassSwap>`,
      backdrop: 'indigo',
      render: () => (
        <div className="flex flex-col items-center gap-3.5">
          <GlassButton
            variant="prominent"
            size="lg"
            icon={<RefreshCw />}
            onClick={() => setSwapToggle((v) => !v)}
          >
            {swapToggle ? '已完成模糊切换 ✓' : '点击体验 GlassSwap 动效'}
          </GlassButton>
          <div className="rounded-full border border-white/55 bg-white/82 px-4 py-1.5 text-[13px] font-semibold backdrop-blur-md dark:border-white/15 dark:bg-slate-900/60">
            <span className="o3-text-shimmer">正在思考论文公式与引文上下文…</span>
          </div>
          <div className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
            <GlassSwap>{swapToggle ? 'Spring: ω=17, ζ=0.42（液滴轻晃）' : '按住上方蓝色按钮可拖动拉伸（gel pull）'}</GlassSwap>
          </div>
        </div>
      ),
    },
    {
      id: 'svg-lens',
      category: 'motion',
      verb: 'Inspect',
      title: 'GlassSvgLens (Tier 2)',
      swift: 'SDF <feDisplacementMap> RGB Split',
      desc: '默认停驻在公式上方展示温和的边缘色散，移动鼠标即可实时追踪并折射任意文本与符号。',
      snippet: `<GlassSvgLens size={92} dispersion={0.22}>...</GlassSvgLens>`,
      backdrop: 'plain',
      render: () => (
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
      ),
    },
  ]

  const filtered = cat === 'all' ? stages : stages.filter((s) => s.category === cat)

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Category Rail */}
      <aside className="hidden w-[206px] shrink-0 flex-col gap-1 border-r border-[var(--o3-hairline)] p-3 md:flex">
        <div className="flex items-center gap-2 px-2.5 pt-1 pb-2">
          <Layers className="size-4 text-[var(--o3-accent)]" />
          <span className="text-[12.5px] font-semibold text-[var(--o3-ink)]">组件分类</span>
        </div>
        {CATEGORIES.map((c) => {
          const count = c.id === 'all' ? stages.length : stages.filter((s) => s.category === c.id).length
          const active = cat === c.id
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={cn(
                'flex h-8 cursor-pointer items-center justify-between rounded-full px-3 text-left text-[12.5px] transition-colors',
                active
                  ? 'bg-[var(--o3-accent-soft)] font-semibold text-[var(--o3-accent)]'
                  : 'text-[var(--o3-ink-muted)] hover:bg-black/[0.045] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.07]',
              )}
            >
              <span>{c.label}</span>
              <span className="font-mono text-[10.5px] opacity-70 tabular-nums">{count}</span>
            </button>
          )
        })}
        <div className="mt-auto rounded-[14px] border border-[var(--o3-hairline)] bg-black/[0.025] p-3 text-[11px] leading-[1.55] text-[var(--o3-ink-muted)] dark:bg-white/[0.03]">
          <div className="font-semibold text-[var(--o3-ink)]">共 {stages.length} 组素材</div>
          点击顶部「AI4Paper 拆分预览」查看由这些组件拼装的独立模块。
        </div>
      </aside>

      {/* Main Catalog Scroll Area */}
      <div className="o3-scroll flex-1 overflow-y-auto px-5 pt-2 pb-12">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          {/* Hero strip */}
          <section className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--o3-hairline)] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Only3Mark size={24} />
                <span className="text-[11.5px] font-semibold tracking-wider text-[var(--o3-accent)] uppercase">
                  Only3UI Motion Asset Library
                </span>
              </div>
              <h1 className="mt-1.5 mb-0 text-[26px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--o3-ink)]">
                液态玻璃动效 UI 组件素材库
              </h1>
              <p className="mt-1 mb-0 max-w-[680px] text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
                涵盖按钮、滑动确认、拖拽透镜、标签页、Dock 放大坞、选择器、开关、滑块、步进器、折叠瓦片、轮播、分栏、抽屉、浮层与光学放大镜。基于 WebGL2（bilalgursen/liquid-glass MIT）+ SVG SDF（samasante/liquid-glass MIT）+ 系统材质三层回退。
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <GlassBadge tone="accent">WebGL2 Lens</GlassBadge>
              <GlassBadge tone="indigo">Spring Physics</GlassBadge>
              <GlassBadge tone="teal">SVG SDF</GlassBadge>
              <GlassBadge tone="success">Reduced Transparency</GlassBadge>
            </div>
          </section>

          {/* Stages Grid */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filtered.map((s) => (
              <StageCard
                key={s.id}
                verb={s.verb}
                title={s.title}
                swift={s.swift}
                desc={s.desc}
                snippet={s.snippet}
                onCopy={() => copySnippet(s.snippet, s.title)}
                backdrop={s.backdrop}
              >
                {s.render()}
              </StageCard>
            ))}
          </div>
        </div>
      </div>

      <GlassDialog open={dialogOpen} onOpenChange={setDialogOpen} width={440} ariaLabel="示例弹窗">
        <div className="flex flex-col gap-3 p-6">
          <h3 className="m-0 text-[17px] font-semibold text-[var(--o3-ink)]">确认重新识别全文排版？</h3>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
            「重新识别」会沿用原文相同段落的译文，并在本机重新解析图文坐标与公式编号。
          </p>
          <div className="mt-2 flex justify-end gap-2">
            <GlassButton variant="subtle" size="sm" optical={false} onClick={() => setDialogOpen(false)}>取消</GlassButton>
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

      <GlassDrawer open={drawerOpen} onOpenChange={setDrawerOpen} title="属性检查器抽屉">
        <div className="flex flex-col gap-4 text-[13px] text-[var(--o3-ink-muted)]">
          <p className="m-0 leading-[1.6]">
            GlassDrawer 从屏幕边缘以弹性曲线滑入，背景轻度模糊，支持点击遮罩或按 Escape 关闭。
          </p>
          <GlassProgress label="光学贴图就绪" value={100} tone="success" />
          <GlassSwitch checked={switchA} onCheckedChange={setSwitchA} label="启用边缘色散" />
          <GlassSlider label="圆角半径" unit="px" min={8} max={32} value={stepperVal} onChange={setStepperVal} />
        </div>
      </GlassDrawer>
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
      <div className="relative flex min-h-[208px] items-center justify-center overflow-hidden p-6">
        <StageBackdrop variant={backdrop} />
        <div className="relative z-10 flex w-full items-center justify-center">{children}</div>
      </div>
      <div className="flex flex-col gap-2 border-t border-[var(--o3-hairline)] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <GlassBadge tone="accent">{verb}</GlassBadge>
            <h2 className="m-0 truncate text-[15px] font-semibold text-[var(--o3-ink)]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-black/[0.045] px-2.5 py-0.5 text-[11px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08]"
            title={snippet}
          >
            <Copy className="size-3" />
            复制用法
          </button>
        </div>
        <p className="m-0 text-[12.5px] leading-[1.52] text-[var(--o3-ink-muted)]">{desc}</p>
        <code className="font-mono text-[11px] text-[var(--o3-ink-muted)]">SwiftUI: {swift}</code>
      </div>
    </section>
  )
}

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
