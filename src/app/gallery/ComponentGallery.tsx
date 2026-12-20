import { useEffect, useState } from 'react'
import {
  Bell,
  BookOpen,
  Command,
  Compass,
  Copy,
  Download,
  FileText,
  Folder,
  Home,
  Languages,
  Layers,
  List,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Wand2,
} from 'lucide-react'
import {
  GlassAccordion,
  GlassActionButton,
  GlassAlertBanner,
  GlassAvatar,
  GlassBadge,
  GlassBreadcrumb,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupDivider,
  GlassCard,
  GlassCarousel,
  GlassCheckbox,
  GlassChip,
  GlassColorPalette,
  GlassCommandPalette,
  GlassContextRing,
  GlassCounter,
  GlassDateReel,
  GlassDialog,
  GlassDock,
  GlassDrawer,
  GlassFloatingBar,
  GlassInput,
  GlassMediaPlayer,
  GlassMenu,
  GlassOtpInput,
  GlassProgress,
  GlassRefractiveBadge,
  GlassSearchInput,
  GlassSegments,
  GlassSelect,
  GlassSkeletonCard,
  GlassSlider,
  GlassSlideToConfirm,
  GlassSplitPane,
  GlassStepper,
  GlassSvgLens,
  GlassSwap,
  GlassSwitch,
  GlassTabs,
  GlassTiltCard,
  GlassTooltip,
  Only3Mark,
  useGlassToast,
} from '@/components'
import { cn } from '@/lib/cn'
import { buildExpandedStages } from './ExpandedStages'

type CategoryId = 'all' | 'buttons' | 'navigation' | 'inputs' | 'surfaces' | 'widgets' | 'overlays' | 'motion'

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: '全部组件' },
  { id: 'buttons', label: '按钮与操作' },
  { id: 'navigation', label: '导航与切换' },
  { id: 'inputs', label: '表单与输入' },
  { id: 'surfaces', label: '卡片与容器' },
  { id: 'widgets', label: '通用小组件' },
  { id: 'overlays', label: '浮层与反馈' },
  { id: 'motion', label: '动效与光学' },
]

type BackdropKind = 'ocean' | 'alpine' | 'forest' | 'linen' | 'bands' | 'plain'

interface StageDef {
  id: string
  category: Exclude<CategoryId, 'all'>
  verb: string
  title: string
  swift: string
  desc: string
  snippet: string
  backdrop: BackdropKind
  render: () => React.ReactNode
}

/**
 * ComponentGallery — Universal Apple-native Liquid Glass Motion UI Asset Library.
 * Backdrops follow restrained macOS Sequoia / Tahoe tonal composition rather than neon AI gradients.
 */
export function ComponentGallery() {
  const { push } = useGlassToast()
  const [cat, setCat] = useState<CategoryId>('all')
  const [seg, setSeg] = useState<'overview' | 'grid' | 'list' | 'gallery'>('list')
  const [tabPill, setTabPill] = useState<'design' | 'code' | 'motion'>('design')
  const [tabLine, setTabLine] = useState<'all' | 'active' | 'done'>('active')
  const [selectVal, setSelectVal] = useState<'auto' | 'light' | 'dark'>('auto')
  const [switchA, setSwitchA] = useState(true)
  const [switchB, setSwitchB] = useState(false)
  const [checkA, setCheckA] = useState(true)
  const [checkB, setCheckB] = useState(false)
  const [sliderVal, setSliderVal] = useState(64)
  const [stepperVal, setStepperVal] = useState(16)
  const [progVal, setProgVal] = useState(68)
  const [searchVal, setSearchVal] = useState('')
  const [inputVal, setInputVal] = useState('')
  const [otpVal, setOtpVal] = useState('42')
  const [accentHex, setAccentHex] = useState('#007AFF')
  const [reelTime, setReelTime] = useState({ hour: 9, minute: 30 })
  const [selectedCount, setSelectedCount] = useState(3)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [extWin, setExtWin] = useState(false)
  const [swapToggle, setSwapToggle] = useState(false)
  const [staggerKey, setStaggerKey] = useState(0)
  const [chips, setChips] = useState(['Design', 'Motion', 'macOS 26'])

  // Global ⌘K / Ctrl+K shortcut opens Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
      desc: 'Apple 原生风格 6 种按钮变体，支持按压光闪、弹性拖拽 pull 与加载状态。',
      snippet: `<GlassButton variant="clear">Clear</GlassButton>\n<GlassButton variant="prominent" icon={<Sparkles />}>Prominent</GlassButton>`,
      backdrop: 'ocean',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <GlassButton variant="clear" optical={false} className="border border-white/60 bg-white/88 text-[#1D1D1F] shadow-sm hover:bg-white">Clear</GlassButton>
          <GlassButton variant="prominent" icon={<Sparkles />}>Prominent</GlassButton>
          <GlassButton variant="tinted" icon={<Plus />} className="border-white/75 bg-white/92 text-[#0066CC] shadow-sm hover:bg-white dark:bg-[#0A84FF]/28 dark:text-[#64B5FF]">
            Tinted
          </GlassButton>
          <GlassButton variant="subtle" className="border border-white/30 bg-white/22 text-white hover:bg-white/32">
            Subtle
          </GlassButton>
          <GlassButton variant="ghost" className="text-white hover:bg-white/18">Ghost</GlassButton>
          <GlassButton variant="danger">Danger</GlassButton>
          <GlassButton variant="clear" optical={false} loading className="border border-white/70 bg-white/90 text-[#1D1D1F] shadow-sm">加载中</GlassButton>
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
      desc: '已融合原版 WebGL2 液滴合并引擎与逐字模糊切换，执行期间液滴平滑融入主体，可选 sweep 全屏波纹转场。',
      snippet: `<GlassActionButton idleLabel="立即部署" loadingLabel="部署中…" successLabel="已完成" onAction={run} />`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassActionButton
            variant="prominent"
            idleLabel="立即同步"
            loadingLabel="同步中…"
            successLabel="已同步"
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
      desc: 'WebGL2 速度拉伸透镜滑轨：拖到终点确认，半途松手弹簧回弹，带文字高光扫过动效。',
      snippet: `<GlassSlideToConfirm successLabel="已解锁" resetAfter={2000} onConfirm={ok}>滑动以确认</GlassSlideToConfirm>`,
      backdrop: 'alpine',
      render: () => (
        <div className="w-full max-w-[336px] rounded-full bg-white/55 p-1 backdrop-blur-sm dark:bg-black/25">
          <GlassSlideToConfirm
            size="md"
            resetAfter={2200}
            pendingLabel="执行中…"
            successLabel="已确认"
            fillClassName="bg-[#007AFF] text-white"
            className="text-[#1D1D1F]/80 dark:text-white/85"
            onConfirm={() => new Promise((r) => window.setTimeout(r, 700))}
          >
            滑动确认发布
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
      backdrop: 'bands',
      render: () => (
        <GlassButtonGroup aria-label="工具栏演示">
          <GlassButton variant="ghost" size="sm" optical={false} icon={<List />}>列表</GlassButton>
          <GlassButton variant="ghost" size="sm" optical={false} icon={<Share2 />}>共享</GlassButton>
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
      swift: 'SegmentedControl + Lens',
      desc: '固定轨道，按住拖动折射透镜跨选项滑行并轻微拉伸，松开才提交选择。',
      snippet: `<GlassSegments aria-label="视图切换" value={v} onValueChange={setV} options={[...]} />`,
      backdrop: 'ocean',
      render: () => (
        <GlassSegments
          aria-label="视图切换示例"
          itemWidth={60}
          value={seg}
          onValueChange={setSeg}
          options={[
            { value: 'overview', label: '概览' },
            { value: 'grid', label: '网格' },
            { value: 'list', label: '列表' },
            { value: 'gallery', label: '画廊' },
          ]}
        />
      ),
    },
    {
      id: 'tabs',
      category: 'navigation',
      verb: 'Travel',
      title: 'GlassTabs & GlassBreadcrumb',
      swift: 'Tabs + Finder Path Bar',
      desc: '折射胶囊标签页、滑动下划线标签页，以及 Finder 风格磨砂路径面包屑。',
      snippet: `<GlassTabs variant="pill" items={items} value={tab} onValueChange={setTab} aria-label="导航" />`,
      backdrop: 'linen',
      render: () => (
        <div className="flex flex-col items-center gap-3.5">
          <GlassTabs
            aria-label="胶囊标签"
            variant="pill"
            value={tabPill}
            onValueChange={setTabPill}
            items={[
              { value: 'design', label: '设计' },
              { value: 'code', label: '代码' },
              { value: 'motion', label: '动效' },
            ]}
          />
          <div className="rounded-xl bg-white/85 px-3 pt-1 shadow-xs backdrop-blur-md dark:bg-[#1c1c1e]/80">
            <GlassTabs
              aria-label="下划线标签"
              variant="underline"
              value={tabLine}
              onValueChange={setTabLine}
              items={[
                { value: 'all', label: '全部' },
                { value: 'active', label: '进行中' },
                { value: 'done', label: '已完成' },
              ]}
            />
          </div>
          <GlassBreadcrumb
            items={[
              { id: 'root', label: 'Macintosh HD', icon: <Home />, onClick: () => push({ title: '根目录' }) },
              { id: 'proj', label: 'Projects', onClick: () => push({ title: 'Projects' }) },
              { id: 'kit', label: 'Only3UI' },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'dock',
      category: 'navigation',
      verb: 'Float',
      title: 'GlassDock',
      swift: 'macOS Magnification Dock',
      desc: '鼠标扫过图标时，当前及邻近图标按弹簧曲线逐级放大并浮起磨砂标签。',
      snippet: `<GlassDock items={dockItems} />`,
      backdrop: 'forest',
      render: () => (
        <GlassDock
          items={[
            { id: 'home', label: '访达', icon: <Compass />, active: true, onClick: () => push({ title: '访达' }) },
            { id: 'doc', label: '文稿', icon: <FileText />, badge: 2, onClick: () => push({ title: '文稿' }) },
            { id: 'lib', label: '图书', icon: <BookOpen />, onClick: () => push({ title: '图书' }) },
            { id: 'dir', label: '文件夹', icon: <Folder />, onClick: () => push({ title: '文件夹' }) },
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
      snippet: `<GlassSearchInput value={q} onChange={...} onClear={...} placeholder="搜索…" />`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col gap-3">
          <GlassSearchInput
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onClear={() => setSearchVal('')}
            placeholder="搜索文件、组件或命令"
          />
          <GlassInput
            pill={false}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onClear={() => setInputVal('')}
            placeholder="输入 bad 测试校验抖动"
            error={inputVal.trim().toLowerCase() === 'bad' ? '请输入有效的地址' : undefined}
          />
        </div>
      ),
    },
    {
      id: 'otp-palette',
      category: 'inputs',
      verb: 'Verify / Pick',
      title: 'GlassOtpInput & GlassColorPalette',
      swift: 'Code Field / System Accent Swatches',
      desc: '6 位验证码输入框（支持粘贴与自动跳转）及苹果系统强调色盘。',
      snippet: `<GlassOtpInput value={code} onChange={setCode} />\n<GlassColorPalette value={hex} onChange={setHex} />`,
      backdrop: 'linen',
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <GlassOtpInput value={otpVal} onChange={setOtpVal} />
          <div className="flex items-center gap-2.5">
            <GlassColorPalette value={accentHex} onChange={setAccentHex} />
            <span className="rounded-full bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1D1D1F] shadow-xs dark:bg-[#1c1c1e]/80 dark:text-[#f5f5f7]">
              {accentHex}
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 'select',
      category: 'inputs',
      verb: 'Stretch',
      title: 'GlassSelect',
      swift: 'Menu Picker + Glass Unfold',
      desc: '玻璃下拉选择器，弹层带模糊上升动效与选中勾标，支持 Escape 关闭。',
      snippet: `<GlassSelect label="外观模式" options={opts} value={v} onValueChange={setV} />`,
      backdrop: 'ocean',
      render: () => (
        <div className="pb-20">
          <div className="rounded-[18px] bg-white/75 p-4 backdrop-blur-md dark:bg-[#1c1c1e]/75">
            <GlassSelect
              label="系统外观"
              value={selectVal}
              onValueChange={setSelectVal}
              options={[
                { value: 'auto', label: '跟随系统', hint: '推荐' },
                { value: 'light', label: '浅色外观', hint: 'Light' },
                { value: 'dark', label: '深色外观', hint: 'Dark' },
              ]}
            />
          </div>
        </div>
      ),
    },
    {
      id: 'switch-checkbox',
      category: 'inputs',
      verb: 'Flip / Tick',
      title: 'GlassSwitch & GlassCheckbox',
      swift: 'Toggle(.switch) / Glass Cap',
      desc: '开关拖拽时滑块膨胀为 WebGL2 透明折射球；复选框带镜面高光与弹性勾选动效。',
      snippet: `<GlassSwitch checked={on} onCheckedChange={setOn} label="自动深色模式" />`,
      backdrop: 'linen',
      render: () => (
        <div className="flex flex-col items-start gap-4 rounded-[18px] border border-white/70 bg-white/82 px-5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/15 dark:bg-[#1c1c1e]/75">
          <div className="flex flex-wrap items-center gap-6">
            <GlassSwitch checked={switchA} onCheckedChange={setSwitchA} label="自动外观" />
            <GlassSwitch checked={switchB} onCheckedChange={setSwitchB} label="触感反馈" />
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <GlassCheckbox checked={checkA} onCheckedChange={setCheckA} label="启用边缘折射" />
            <GlassCheckbox checked={checkB} onCheckedChange={setCheckB} label="高对比度边框" />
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
      snippet: `<GlassSlider label="缩放比例" min={20} max={100} value={v} onChange={setV} unit="%" />`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col items-center gap-3">
          <div className="w-full rounded-[16px] border border-white/65 bg-white/78 px-4 py-2.5 shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-[#1c1c1e]/75">
            <GlassSlider label="缩放比例" min={20} max={100} step={1} value={sliderVal} onChange={setSliderVal} unit="%" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassStepper label="字号" unit="px" min={12} max={24} value={stepperVal} onChange={setStepperVal} />
            <div className="inline-flex items-center gap-1 rounded-full border border-white/60 bg-white/82 px-3 py-1 font-mono text-[11px] font-medium text-[var(--o3-ink)] backdrop-blur-md dark:border-white/15 dark:bg-[#1c1c1e]/75">
              <GlassCounter value={sliderVal * 128} follow /> px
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
      desc: '真实边缘折射与高光斜边：左为 WebGL2 透镜折射卡片，右为实时 GPU 毛玻璃卡片（均保留 1px 镜面高光环与多层投影）。',
      snippet: `<GlassCard preset="card" radius={24} blur={2} tint={0.28} className="p-5">...</GlassCard>`,
      backdrop: 'bands',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <GlassCard preset="card" radius={24} blur={1.5} tint={0.26} className="w-[216px] p-4.5">
            <div className="text-[10.5px] font-semibold tracking-wider text-white/85 uppercase drop-shadow-xs">
              WebGL2 Lens
            </div>
            <div className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-white drop-shadow-xs">
              Curved Bezel
            </div>
            <p className="mt-1.5 mb-0 text-[12px] leading-[1.5] text-white/85">
              边缘实时折射后方高对比色带与色散。
            </p>
          </GlassCard>
          <GlassCard preset="card" forceMaterial radius={24} className="w-[216px] p-4.5 bg-white/42 dark:bg-black/38">
            <div className="text-[10.5px] font-semibold tracking-wider text-[#1D1D1F]/70 uppercase dark:text-white/70">
              Live Frost
            </div>
            <div className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-white">
              Tahoe Sheet
            </div>
            <p className="mt-1.5 mb-0 text-[12px] leading-[1.5] text-[#1D1D1F]/75 dark:text-white/75">
              原生实时模糊，适合大面积面板与抽屉。
            </p>
          </GlassCard>
        </div>
      ),
    },
    {
      id: 'carousel',
      category: 'surfaces',
      verb: 'Browse',
      title: 'GlassCarousel',
      swift: 'Glass Card Reel',
      desc: '已融合原版弹簧物理、两侧景深失焦模糊（bend/fade）与玻璃指示点 bar，支持拖拽轻拂与键盘切换。',
      snippet: `<GlassCarousel items={slides} />`,
      backdrop: 'ocean',
      render: () => (
        <GlassCarousel
          items={[
            {
              id: 'c1',
              content: (
                <GlassCard preset="card" forceMaterial radius={24} className="bg-white/62 p-4.5 dark:bg-[#1c1c1e]/64">
                  <div className="text-[10.5px] font-semibold tracking-wider text-[#007AFF] uppercase">FEATURE 01</div>
                  <div className="mt-1 text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-white">
                    Optical Refraction
                  </div>
                  <div className="mt-1 text-[12px] text-[#1D1D1F]/70 dark:text-white/70">圆角边缘弯曲背后色彩与网格</div>
                </GlassCard>
              ),
            },
            {
              id: 'c2',
              content: (
                <GlassCard preset="card" forceMaterial radius={24} className="bg-white/62 p-4.5 dark:bg-[#1c1c1e]/64">
                  <div className="text-[10.5px] font-semibold tracking-wider text-[#248A3D] uppercase dark:text-[#30D158]">
                    FEATURE 02
                  </div>
                  <div className="mt-1 text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-white">
                    Spring Physics
                  </div>
                  <div className="mt-1 text-[12px] text-[#1D1D1F]/70 dark:text-white/70">欠阻尼弹簧模拟液滴轻晃</div>
                </GlassCard>
              ),
            },
            {
              id: 'c3',
              content: (
                <GlassCard preset="card" forceMaterial radius={24} className="bg-white/62 p-4.5 dark:bg-[#1c1c1e]/64">
                  <div className="text-[10.5px] font-semibold tracking-wider text-[#C93400] uppercase dark:text-[#FF9F0A]">
                    FEATURE 03
                  </div>
                  <div className="mt-1 text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-white">
                    Accessibility
                  </div>
                  <div className="mt-1 text-[12px] text-[#1D1D1F]/70 dark:text-white/70">支持减少透明度与减弱动效</div>
                </GlassCard>
              ),
            },
          ]}
        />
      ),
    },
    {
      id: 'accordion',
      category: 'surfaces',
      verb: 'Part',
      title: 'GlassAccordion',
      swift: 'Parting Glass Tiles',
      desc: '已融合原版 WebGL2 分离瓦片手风琴：展开时瓦片相互推开、圆角增大，内容从模糊弹性展开至清晰。',
      snippet: `<GlassAccordion items={items} defaultOpenIds={['1']} />`,
      backdrop: 'forest',
      render: () => (
        <div className="w-full max-w-[340px]">
          <GlassAccordion
            defaultOpenIds={['a1']}
            items={[
              {
                id: 'a1',
                title: '物理折射与降级策略',
                subtitle: 'WebGL2 → SVG SDF → 系统材质',
                content: '优先使用共享 WebGL2 上下文绘制真实折射；不支持或减少透明度时无缝切换。',
              },
              {
                id: 'a2',
                title: '键盘与读屏无障碍',
                subtitle: 'Roving Focus · Escape 关闭',
                content: '分段切换、工具栏、菜单与命令面板均支持完整键盘方向键与焦点返回。',
              },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'split-drawer',
      category: 'surfaces',
      verb: 'Resize / Slide',
      title: 'GlassSplitPane & GlassDrawer',
      swift: 'HSplitView / Sheet Inspector',
      desc: '可拖拽 macOS 分栏分隔条与修复后的实时模糊检查器抽屉（完整填充高度，无内容挤压）。',
      snippet: `<GlassDrawer open={open} onOpenChange={setOpen} title="属性检查器">...</GlassDrawer>`,
      backdrop: 'linen',
      render: () => (
        <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
          <div className="h-[104px] w-full overflow-hidden rounded-[18px] border border-white/65 bg-white/65 p-1.5 backdrop-blur-xl dark:border-white/15 dark:bg-[#1c1c1e]/60">
            <GlassSplitPane
              defaultRatio={0.44}
              left={
                <div className="flex h-full items-center justify-center rounded-[12px] bg-[#007AFF]/12 text-[12px] font-medium text-[#007AFF] dark:text-[#0A84FF]">
                  主栏（拖动中缝）
                </div>
              }
              right={
                <div className="flex h-full items-center justify-center rounded-[12px] bg-white/90 text-[12px] font-medium text-[var(--o3-ink)] dark:bg-white/10">
                  细节栏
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

    // ── UNIVERSAL WIDGETS ──
    {
      id: 'media-player',
      category: 'widgets',
      verb: 'Play',
      title: 'GlassMediaPlayer',
      swift: 'Control Center Media Widget',
      desc: '仿 iOS 26 / macOS Tahoe 控制中心播放卡片，支持播放计时、拖动进度条与静音切换。',
      snippet: `<GlassMediaPlayer title="Nocturne in C♯ Minor" artist="Ambient Studio" />`,
      backdrop: 'ocean',
      render: () => <GlassMediaPlayer />,
    },
    {
      id: 'date-reel',
      category: 'widgets',
      verb: 'Spin',
      title: 'GlassDateReel',
      swift: 'Wheel Date/Time Picker',
      desc: '已融合原版惯性滚轮选择器（支持橡皮筋越界拉伸与 UI SDK 控制器）。',
      snippet: `<GlassDateReel hour={time.hour} minute={time.minute} onChange={setTime} />`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex flex-col items-center gap-2.5">
          <GlassDateReel hour={reelTime.hour} minute={reelTime.minute} onChange={setReelTime} />
          <span className="rounded-full bg-white/80 px-3 py-0.5 font-mono text-[11.5px] font-medium text-[#1D1D1F] backdrop-blur-md dark:bg-[#1c1c1e]/80 dark:text-[#f5f5f7]">
            已选 {String(reelTime.hour).padStart(2, '0')}:{String(reelTime.minute).padStart(2, '0')}
          </span>
        </div>
      ),
    },
    {
      id: 'skeleton',
      category: 'widgets',
      verb: 'Load',
      title: 'GlassSkeleton & GlassSkeletonCard',
      swift: 'Redacted Material Shimmer',
      desc: '通用磨砂加载骨架屏，采用柔和中性灰度扫光，避免高饱和渐变闪烁。',
      snippet: `<GlassSkeletonCard />`,
      backdrop: 'linen',
      render: () => <GlassSkeletonCard />,
    },
    {
      id: 'floating-bar',
      category: 'widgets',
      verb: 'Context',
      title: 'GlassFloatingBar',
      swift: 'Bottom Selection Action Pill',
      desc: '通用多选上下文悬浮工具条，适合文件管理器、相册、表格或邮件列表批量操作。',
      snippet: `<GlassFloatingBar count={3} onClear={clear} actions={...} />`,
      backdrop: 'forest',
      render: () => (
        <div className="flex flex-col items-center gap-3">
          {selectedCount > 0 ? (
            <GlassFloatingBar
              count={selectedCount}
              onClear={() => setSelectedCount(0)}
              actions={
                <>
                  <GlassButton variant="ghost" size="xs" optical={false} icon={<Share2 />} onClick={() => push({ title: '已共享所选项目' })}>共享</GlassButton>
                  <GlassButton variant="ghost" size="xs" optical={false} icon={<Download />} onClick={() => push({ title: '已开始下载' })}>下载</GlassButton>
                  <GlassButton variant="ghost" size="xs" optical={false} icon={<Trash2 />} className="text-[#FF3B30]" onClick={() => setSelectedCount(0)}>删除</GlassButton>
                </>
              }
            />
          ) : (
            <GlassButton variant="clear" size="sm" onClick={() => setSelectedCount(3)}>
              模拟选中 3 项
            </GlassButton>
          )}
        </div>
      ),
    },

    // ── OVERLAYS & FEEDBACK ──
    {
      id: 'overlays',
      category: 'overlays',
      verb: 'Unfold / Rise',
      title: 'Popover, Menu, Tooltip, Command & Toast',
      swift: 'Spotlight ⌘K / Sheet / Menu',
      desc: '完整浮层家族：支持按 ⌘K 唤起 Spotlight 风格命令面板、快捷菜单、悬停气泡、弹窗与堆叠通知。',
      snippet: `<GlassCommandPalette open={open} onOpenChange={setOpen} items={cmds} />`,
      backdrop: 'ocean',
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <GlassButton variant="clear" size="sm" icon={<Command />} onClick={() => setPaletteOpen(true)}>
            命令面板 ⌘K
          </GlassButton>
          <div className="inline-flex items-center gap-1 rounded-full border border-white/60 bg-white/80 px-2.5 py-1 backdrop-blur-md dark:border-white/15 dark:bg-[#1c1c1e]/70">
            <span className="text-[11.5px] font-medium text-[var(--o3-ink-muted)]">环形表</span>
            <GlassContextRing
              usedTokens={42180}
              capacityTokens={256000}
              extendedCapacity={1000000}
              usingExtended={extWin}
              onToggleExtended={setExtWin}
              omittedTurns={4}
            />
          </div>
          <GlassTooltip label="快速保存" shortcut="⌘S">
            <GlassButton variant="clear" size="sm">悬停提示</GlassButton>
          </GlassTooltip>
          <GlassMenu
            width={180}
            items={[
              { id: 'a', label: '新建文档…', icon: <Plus />, shortcut: '⌘N', onSelect: () => push({ title: '已新建文档' }) },
              { id: 'b', label: '导出为 PDF', icon: <Download />, shortcut: '⌘E', onSelect: () => push({ title: '已导出 PDF', kind: 'success' }) },
            ]}
            trigger={(_open, toggle) => <GlassButton variant="clear" size="sm" onClick={toggle}>下拉菜单</GlassButton>}
          />
          <GlassButton variant="clear" size="sm" onClick={() => setDialogOpen(true)}>弹窗</GlassButton>
          <GlassButton
            variant="prominent"
            size="sm"
            icon={<Bell />}
            onClick={() => push({ title: '同步完成', description: '所有改动已保存至本地与云端', kind: 'success' })}
          >
            通知
          </GlassButton>
        </div>
      ),
    },
    {
      id: 'banners',
      category: 'overlays',
      verb: 'Notify',
      title: 'GlassAlertBanner',
      swift: 'Inline Material Callout',
      desc: '遵循苹果语义四色（Blue / Green / Orange / Red）的内联磨砂提示横幅。',
      snippet: `<GlassAlertBanner tone="warning" title="电量较低" description="..." />`,
      backdrop: 'plain',
      render: () => (
        <div className="flex w-full max-w-[440px] flex-col gap-2">
          <GlassAlertBanner tone="info" title="有可用更新" description="Only3UI v0.2 已采用 Apple 原生语义色彩。" />
          <GlassAlertBanner tone="success" title="验证通过" description="所有对比度与减少透明度回退已就绪。" />
          <GlassAlertBanner tone="warning" title="注意" description="大尺寸常驻浮层建议优先使用 forceMaterial。" />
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
      snippet: `<GlassProgress label="上传进度" value={68} />`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex w-full max-w-[300px] flex-col gap-3 rounded-[18px] border border-white/65 bg-white/82 p-4 shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-[#1c1c1e]/75">
          <GlassProgress label="同步进度" value={progVal} />
          <GlassProgress label="正在索引文件…" indeterminate tone="warning" />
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
      desc: '含静态玻璃徽章、连续跑马灯折射徽章（GlassRefractiveBadge，悬停加速）、可移除标签与在线头像。',
      snippet: `<GlassRefractiveBadge>New</GlassRefractiveBadge>\n<GlassChip tone="accent" onRemove={...}>Design</GlassChip>`,
      backdrop: 'bands',
      render: () => (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassBadge tone="accent" dot>System Blue</GlassBadge>
            <GlassBadge tone="success">Active</GlassBadge>
            <GlassBadge tone="amber">Beta</GlassBadge>
            <GlassAvatar initials="OS" status="online" size={34} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassRefractiveBadge className="w-[92px] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
              New
            </GlassRefractiveBadge>
            <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] text-[#1D1D1F] backdrop-blur-sm">流动折射字幕</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {chips.map((c) => (
              <GlassChip key={c} tone="accent" onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}>
                {c}
              </GlassChip>
            ))}
            {chips.length === 0 && (
              <GlassButton variant="subtle" size="xs" optical={false} onClick={() => setChips(['Design', 'Motion', 'macOS 26'])}>
                恢复标签
              </GlassButton>
            )}
          </div>
        </div>
      ),
    },

    // ── MOTION & OPTICS ──
    {
      id: 'tilt-card',
      category: 'motion',
      verb: 'Spatial',
      title: 'GlassTiltCard (3D 空间光感)',
      swift: 'rotation3DEffect + Specular Glare',
      desc: '移动鼠标体验 Apple TV / visionOS 风格的三维透视倾角与光标追踪镜面高光。',
      snippet: `<GlassTiltCard>...</GlassTiltCard>`,
      backdrop: 'forest',
      render: () => (
        <GlassTiltCard className="w-[260px]">
          <div className="flex items-center justify-between">
            <Only3Mark size={28} />
            <GlassBadge tone="accent">Spatial</GlassBadge>
          </div>
          <div className="mt-3 text-[16px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-white">
            Apple Glass Pass
          </div>
          <p className="mt-1 mb-0 text-[12px] text-[#1D1D1F]/80 dark:text-white/80">
            移动指针体验三维倾角与镜面高光。
          </p>
        </GlassTiltCard>
      ),
    },
    {
      id: 'motion-lab',
      category: 'motion',
      verb: 'Animate',
      title: '动效原语（GlassSwap / Stagger / Shimmer）',
      swift: 'contentTransition / spring()',
      desc: '支持逐字模糊切换（GlassSwap）、扫光文字（o3-text-shimmer）与阶梯弹性入场动画重播。',
      snippet: `<GlassSwap>{saved ? '已保存' : '点击切换'}</GlassSwap>`,
      backdrop: 'alpine',
      render: () => (
        <div className="flex w-full flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <GlassButton variant="prominent" size="sm" icon={<RefreshCw />} onClick={() => setSwapToggle((v) => !v)}>
              {swapToggle ? '已完成切换 ✓' : 'GlassSwap 切换'}
            </GlassButton>
            <GlassButton variant="clear" size="sm" onClick={() => setStaggerKey((k) => k + 1)}>
              重播阶梯入场
            </GlassButton>
          </div>
          <div key={staggerKey} className="flex w-full max-w-[320px] gap-2">
            {['Elastic', 'Refract', 'Settle'].map((lbl, idx) => (
              <div
                key={lbl}
                style={{ animationDelay: `${idx * 85}ms` }}
                className="o3-stagger-in flex flex-1 items-center justify-center rounded-[12px] border border-white/65 bg-white/82 py-2 text-[11.5px] font-semibold text-[#1D1D1F] shadow-xs backdrop-blur-md dark:border-white/15 dark:bg-[#1c1c1e]/75 dark:text-white"
              >
                {lbl}
              </div>
            ))}
          </div>
          <div className="rounded-full border border-white/60 bg-white/82 px-4 py-1 text-[12px] font-semibold backdrop-blur-md dark:border-white/15 dark:bg-[#1c1c1e]/75">
            <span className="o3-text-shimmer">正在实时计算弹簧阻尼与光学折射…</span>
          </div>
          <span className="text-[11px] font-medium text-[#1D1D1F]/70 dark:text-white/70">
            <GlassSwap>{swapToggle ? 'Spring: ω=17, ζ=0.42' : '点击或按住拖拉体验弹性反馈'}</GlassSwap>
          </span>
        </div>
      ),
    },
    {
      id: 'svg-lens',
      category: 'motion',
      verb: 'Inspect',
      title: 'GlassSvgLens (Tier 2)',
      swift: 'SDF <feDisplacementMap>',
      desc: '默认停驻展示温和的边缘色散，移动鼠标即可实时追踪并折射任意 DOM 文本与色块。',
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
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(60,60,67,0.05)_0,rgba(60,60,67,0.05)_1px,transparent_1px,transparent_24px)]" />
          <div className="relative z-10 font-serif text-[23px] font-semibold tracking-tight text-[var(--o3-ink)]">
            ℒ = ℒ<sub className="text-[13px]">MTP</sub> + α · ℒ<sub className="text-[13px]">NTP</sub>
          </div>
          <div className="relative z-10 mt-2 font-mono text-[11px] text-[var(--o3-ink-muted)]">
            Move cursor here to bend live DOM text
          </div>
          <div className="relative z-10 mt-3.5 flex justify-center gap-2.5">
            <span className="h-3 w-12 rounded-full bg-[#007AFF]" />
            <span className="h-3 w-12 rounded-full bg-[#30B0C7]" />
            <span className="h-3 w-12 rounded-full bg-[#34C759]" />
            <span className="h-3 w-12 rounded-full bg-[#FF9500]" />
          </div>
          <span className="pointer-events-none absolute right-2.5 bottom-2 z-20 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-medium text-[var(--o3-ink-muted)] dark:bg-white/[0.1]">
            实时折射
          </span>
        </GlassSvgLens>
      ),
    },
    ...buildExpandedStages(push),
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
          <div className="font-semibold text-[var(--o3-ink)]">共 {stages.length} 组通用素材</div>
          按 <kbd className="font-mono text-[10px]">⌘K</kbd> 可随时打开命令面板。
        </div>
      </aside>

      {/* Main Catalog Scroll Area */}
      <div className="o3-scroll flex-1 overflow-y-auto px-5 pt-2 pb-12">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          <section className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--o3-hairline)] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Only3Mark size={24} />
                <span className="text-[11.5px] font-semibold tracking-wider text-[var(--o3-accent)] uppercase">
                  Only3UI · Apple-Native Design Kit
                </span>
              </div>
              <h1 className="mt-1.5 mb-0 text-[26px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--o3-ink)]">
                液态玻璃动效 UI 组件素材库
              </h1>
              <p className="mt-1 mb-0 max-w-[760px] text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
                已融合 <code className="font-mono text-[11.5px]">bilalgursen/liquid-glass</code>、<code className="font-mono text-[11.5px]">samasante/liquid-glass</code> 与 <code className="font-mono text-[11.5px]">rdev/liquid-glass-react</code> 的原版物理引擎与动效，统一采用苹果原生中性灰阶与系统语义色（#007AFF / #34C759 / #FF9500 / #FF3B30），新增天气、统计、日历、控制中心、通知堆叠、定价与分页等通用素材。
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <GlassBadge tone="accent">Apple Palette</GlassBadge>
              <GlassBadge tone="neutral">WebGL2 + Live Frost</GlassBadge>
              <GlassBadge tone="success">Motion Primitives</GlassBadge>
            </div>
          </section>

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
          <h3 className="m-0 text-[17px] font-semibold text-[var(--o3-ink)]">确认重置全部偏好设置？</h3>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
            此操作会将主题外观与光学参数恢复为默认值，不会影响已保存的数据。
          </p>
          <div className="mt-2 flex justify-end gap-2">
            <GlassButton variant="subtle" size="sm" optical={false} onClick={() => setDialogOpen(false)}>取消</GlassButton>
            <GlassButton
              variant="prominent"
              size="sm"
              onClick={() => {
                setDialogOpen(false)
                push({ title: '已恢复默认设置', kind: 'success' })
              }}
            >
              确认重置
            </GlassButton>
          </div>
        </div>
      </GlassDialog>

      <GlassDrawer open={drawerOpen} onOpenChange={setDrawerOpen} title="属性检查器抽屉">
        <div className="flex flex-col gap-5 text-[13px] text-[var(--o3-ink-muted)]">
          <p className="m-0 leading-[1.6]">
            GlassDrawer 采用原生实时 GPU 磨砂（forceMaterial），在任意滚动背景上均保持锐利边缘与 1px 镜面高光，且完整填充高度无内容挤压。
          </p>
          <GlassProgress label="光学贴图就绪" value={100} tone="success" />
          <div className="rounded-[16px] border border-black/[0.06] bg-white/55 p-3.5 dark:border-white/[0.1] dark:bg-white/[0.06]">
            <GlassSwitch checked={switchA} onCheckedChange={setSwitchA} label="启用边缘色散" />
          </div>
          <div className="rounded-[16px] border border-black/[0.06] bg-white/55 p-3.5 dark:border-white/[0.1] dark:bg-white/[0.06]">
            <GlassSlider label="圆角半径" unit="px" min={8} max={32} value={stepperVal} onChange={setStepperVal} />
          </div>
          <GlassAlertBanner tone="info" title="提示" description="按 Escape 或点击左侧遮罩即可关闭。" />
        </div>
      </GlassDrawer>

      <GlassCommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={[
          { id: 'cmd-1', group: '导航', label: '切换到「全部组件」', icon: <Layers />, onSelect: () => setCat('all') },
          { id: 'cmd-2', group: '导航', label: '查看「通用小组件」', icon: <Sparkles />, onSelect: () => setCat('widgets') },
          { id: 'cmd-3', group: '工具', label: '打开属性检查器抽屉', shortcut: '⌘I', icon: <Settings />, onSelect: () => setDrawerOpen(true) },
          { id: 'cmd-4', group: '反馈', label: '发送测试通知', icon: <Bell />, onSelect: () => push({ title: '来自命令面板', kind: 'success' }) },
        ]}
      />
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
  backdrop: BackdropKind
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] shadow-[0_2px_10px_rgba(0,0,0,0.035)]">
      <div className="relative flex min-h-[224px] items-center justify-center overflow-hidden p-6">
        <StageBackdrop variant={backdrop} />
        <div className="relative z-10 flex w-full items-center justify-center">{children}</div>
      </div>
      <div className="flex flex-col gap-2 border-t border-[var(--o3-hairline)] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <GlassBadge tone="neutral">{verb}</GlassBadge>
            <h2 className="m-0 truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--o3-ink)]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.09]"
            title={snippet}
          >
            <Copy className="size-3" />
            复制用法
          </button>
        </div>
        <p className="m-0 text-[12.5px] leading-[1.52] text-[var(--o3-ink-muted)]">{desc}</p>
        <code className="font-mono text-[11px] text-[var(--o3-ink-subtle)]">SwiftUI: {swift}</code>
      </div>
    </section>
  )
}

/**
 * Restrained macOS Sequoia / Tahoe–style flat-DOM backdrops with real tonal contrast
 * so optical refraction, bezel bending, and specular rims read unmistakably (zero neon AI purple).
 */
function StageBackdrop({ variant }: { variant: BackdropKind }) {
  if (variant === 'plain') return null

  if (variant === 'bands') {
    const tones = ['#102A43', '#1E4E6E', '#336E7B', '#5E807F', '#9BA8A5', '#C8A98E', '#8C583A', '#2B2B2E']
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex">
        {tones.map((c, i) => (
          <div key={i} className="h-full flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>
    )
  }

  if (variant === 'ocean') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#1B3A57]">
        <div className="absolute -bottom-16 -left-16 h-64 w-80 rounded-[60px] bg-[#2C6E91]" />
        <div className="absolute -top-12 right-0 h-56 w-72 rounded-[50px] bg-[#0F2740]" />
        <div className="absolute top-1/2 right-12 h-24 w-48 -translate-y-1/2 rounded-full bg-[#68A6C2]/55" />
      </div>
    )
  }

  if (variant === 'alpine') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#E5E5EA] dark:bg-[#1C1C1E]">
        <div className="absolute inset-x-0 bottom-0 h-[32%] bg-[#D1D1D6] dark:bg-[#2C2C2E]" />
        <div className="absolute top-5 right-8 h-16 w-40 rounded-[20px] bg-[#AEAEB2]/45 dark:bg-[#3A3A3C]" />
        <div className="absolute bottom-4 left-8 h-12 w-44 rounded-[18px] bg-[#1D1D1F]/10 dark:bg-white/10" />
      </div>
    )
  }

  if (variant === 'forest') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#1E3B33]">
        <div className="absolute -top-14 left-6 h-56 w-64 rounded-[52px] bg-[#2F5D50]" />
        <div className="absolute -right-10 -bottom-14 h-60 w-72 rounded-[60px] bg-[#5E8274]" />
        <div className="absolute bottom-6 left-8 h-16 w-40 rounded-full bg-[#DCE6E1]/28" />
      </div>
    )
  }

  // linen (warm Apple editorial tone)
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#E8E2D8] dark:bg-[#2A2622]">
      <div className="absolute -top-10 -right-10 h-52 w-64 rounded-[48px] bg-[#C9B7A2]/75 dark:bg-[#493E33]" />
      <div className="absolute -bottom-12 left-4 h-44 w-60 rounded-[48px] bg-[#8E6F58]/35 dark:bg-[#6E5643]/55" />
    </div>
  )
}
