import { useState } from 'react'
import {
  AlarmClock,
  ChevronDown,
  Copy,
  Download,
  Ellipsis,
  Folder,
  FolderInput,
  Heart,
  LayoutGrid,
  Mail,
  Moon,
  Pencil,
  Share2,
  Sunrise,
  Trash2,
  Users,
  Zap,
} from 'lucide-react'
import {
  GlassButton,
  GlassCalendarWidget,
  GlassControlCenter,
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  GlassField,
  GlassFieldInput,
  GlassFieldLabel,
  GlassGrowMenu,
  GlassGrowMenuContent,
  GlassGrowMenuItem,
  GlassGrowMenuSeparator,
  GlassGrowMenuSub,
  GlassGrowMenuSubContent,
  GlassGrowMenuSubTrigger,
  GlassGrowMenuTrigger,
  GlassInputError,
  GlassLoupe,
  GlassMusicMiniBar,
  GlassNotificationStack,
  GlassOrbBadge,
  GlassPagination,
  GlassParticleOrb,
  GlassPricingCard,
  GlassSearch,
  GlassStatsWidget,
  GlassUnfoldPopover,
  GlassUnfoldPopoverClose,
  GlassUnfoldPopoverContent,
  GlassUnfoldPopoverDescription,
  GlassUnfoldPopoverTitle,
  GlassUnfoldPopoverTrigger,
  GlassWeatherWidget,
  type GlassSearchLayer,
  type ParticleOrbState,
} from '@/components'

export interface ExpandedStageDef {
  id: string
  category: 'buttons' | 'navigation' | 'inputs' | 'surfaces' | 'widgets' | 'overlays' | 'motion'
  verb: string
  title: string
  swift: string
  desc: string
  snippet: string
  backdrop: 'ocean' | 'alpine' | 'forest' | 'linen' | 'bands' | 'plain'
  render: () => React.ReactNode
}

const SEARCH_FILES = ['DesignTokens.json', 'GlassAccordion.tsx', 'GlassCalendarWidget.tsx', 'OpticsGuide.md']
const SEARCH_LAYERS: GlassSearchLayer[] = [
  {
    value: 'components',
    label: '组件',
    icon: <LayoutGrid className="size-4" />,
    items: [
      { value: 'weather', label: 'GlassWeatherWidget', keywords: ['widget'] },
      { value: 'stats', label: 'GlassStatsWidget', keywords: ['kpi', 'chart'] },
      { value: 'calendar', label: 'GlassCalendarWidget', keywords: ['date'] },
      { value: 'pricing', label: 'GlassPricingCard', keywords: ['plan'] },
    ],
  },
  {
    value: 'files',
    label: '文件',
    icon: <Folder className="size-4" />,
    search: (q, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(
          () =>
            resolve(
              SEARCH_FILES.filter((n) => n.toLowerCase().includes(q.toLowerCase())).map((n) => ({
                value: n,
                label: n,
                description: 'src/components',
              })),
            ),
          380,
        )
        signal.addEventListener('abort', () => clearTimeout(id))
      }),
  },
  {
    value: 'authors',
    label: '作者',
    icon: <Users className="size-4" />,
    items: [
      { value: 'bilal', label: 'bilalgursen/liquid-glass' },
      { value: 'sam', label: 'samasante/liquid-glass' },
      { value: 'rdev', label: 'rdev/liquid-glass-react' },
    ],
  },
  {
    value: 'actions',
    label: '操作',
    icon: <Zap className="size-4" />,
    items: [
      { value: 'tokens', label: '重新生成 tokens' },
      { value: 'dark', label: '切换深浅色' },
    ],
  },
]

function PaginationDemo() {
  const [page, setPage] = useState(3)
  return (
    <div className="flex flex-col items-center gap-3">
      <GlassPagination page={page} totalPages={12} onPageChange={setPage} />
      <span className="rounded-full bg-white/80 px-3 py-0.5 font-mono text-[11px] font-medium text-[#1D1D1F] backdrop-blur-md dark:bg-[#1c1c1e]/80 dark:text-[#f5f5f7]">
        第 {page} / 12 页
      </span>
    </div>
  )
}

function GlassSearchDemo() {
  const [opened, setOpened] = useState<string | null>(null)
  return (
    <div className="relative isolate flex w-full flex-col items-center justify-center gap-2 py-4">
      <GlassSearch
        label="检索素材库"
        placeholder={opened ? `已选 ${opened}` : '点击展开分类液滴，或输入 Glass'}
        layers={SEARCH_LAYERS}
        limit={3}
        className="w-full max-w-[360px]"
        onAction={(item) => setOpened(item.label)}
      />
    </div>
  )
}

function GlassFieldShakeDemo() {
  const [saved, setSaved] = useState('')
  return (
    <form
      className="flex w-full max-w-[380px] items-start gap-2 pt-5 pb-7"
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(String(new FormData(e.currentTarget).get('email') ?? ''))
      }}
    >
      <div className="relative min-w-0 flex-1">
        <GlassField name="email" className="relative">
          <GlassFieldLabel className="absolute bottom-full mb-1.5 px-3 text-[11.5px] font-medium text-[var(--o3-ink)]">
            邮箱（留空提交测试抖动）
          </GlassFieldLabel>
          <GlassFieldInput
            size="md"
            type="email"
            required
            placeholder="name@example.com"
            clearable={false}
            start={<Mail className="size-4" />}
            onValueChange={() => setSaved('')}
            className="w-full"
          />
          <div className="absolute inset-x-0 top-full mt-1.5">
            <GlassInputError match="valueMissing">请输入邮箱地址。</GlassInputError>
            <GlassInputError match="typeMismatch">邮箱格式不正确。</GlassInputError>
          </div>
        </GlassField>
      </div>
      <GlassButton type="submit" variant="prominent" size="md" className="h-10">
        {saved ? '已订阅' : '提交'}
      </GlassButton>
    </form>
  )
}

function UpstreamPopupsDemo() {
  const [remind, setRemind] = useState<string | null>(null)
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassDropdownMenu over="center">
        <GlassDropdownMenuTrigger className="h-10 px-4 text-[13px]">
          居中变形菜单
          <ChevronDown className="size-3.5 opacity-60" />
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>
            <Pencil className="size-4" />
            重命名
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Copy className="size-4" />
            复制
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Share2 className="size-4" />
            分享
          </GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem destructive>
            <Trash2 className="size-4" />
            删除
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>

      <GlassUnfoldPopover>
        <GlassUnfoldPopoverTrigger className="h-10 px-4 text-[13px]">
          <AlarmClock className="size-3.5" />
          {remind ?? '展开浮层'}
        </GlassUnfoldPopoverTrigger>
        <GlassUnfoldPopoverContent>
          <GlassUnfoldPopoverTitle>设置提醒</GlassUnfoldPopoverTitle>
          <GlassUnfoldPopoverDescription>触发按钮就地弹性展开为玻璃浮层。</GlassUnfoldPopoverDescription>
          <div className="flex flex-col gap-1">
            {[
              { label: '一小时后', icon: AlarmClock },
              { label: '今晚 20:00', icon: Moon },
              { label: '明早 09:00', icon: Sunrise },
            ].map(({ label, icon: Icon }) => (
              <GlassUnfoldPopoverClose key={label} className="justify-start px-3" onClick={() => setRemind(label)}>
                <Icon className="size-4" />
                {label}
              </GlassUnfoldPopoverClose>
            ))}
          </div>
        </GlassUnfoldPopoverContent>
      </GlassUnfoldPopover>

      <GlassGrowMenu>
        <GlassGrowMenuTrigger aria-label="更多操作" className="w-10 px-0">
          <Ellipsis className="size-4" />
        </GlassGrowMenuTrigger>
        <GlassGrowMenuContent align="center">
          <GlassGrowMenuItem>
            <Heart className="size-4" />
            收藏
          </GlassGrowMenuItem>
          <GlassGrowMenuItem>
            <Download className="size-4" />
            下载
          </GlassGrowMenuItem>
          <GlassGrowMenuSub>
            <GlassGrowMenuSubTrigger>
              <FolderInput className="size-4" />
              移动到
            </GlassGrowMenuSubTrigger>
            <GlassGrowMenuSubContent>
              <GlassGrowMenuItem>常用</GlassGrowMenuItem>
              <GlassGrowMenuItem>归档</GlassGrowMenuItem>
            </GlassGrowMenuSubContent>
          </GlassGrowMenuSub>
          <GlassGrowMenuSeparator />
          <GlassGrowMenuItem destructive>
            <Trash2 className="size-4" />
            删除
          </GlassGrowMenuItem>
        </GlassGrowMenuContent>
      </GlassGrowMenu>
    </div>
  )
}

const ORB_STATES: { id: ParticleOrbState; label: string; hint: string }[] = [
  { id: 'idle', label: '待机', hint: '深海冰蓝' },
  { id: 'listening', label: '聆听', hint: '波纹扩散' },
  { id: 'thinking', label: '思考', hint: '高速汇聚' },
  { id: 'speaking', label: '回应', hint: '声频脉冲' },
  { id: 'done', label: '完成', hint: '翠绿对勾' },
  { id: 'error', label: '出错', hint: '珊瑚红警戒' },
]

function ParticleOrbDemo() {
  const [orbState, setOrbState] = useState<ParticleOrbState>('idle')
  const [lines, setLines] = useState(true)
  const meta = ORB_STATES.find((s) => s.id === orbState) ?? ORB_STATES[0]

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="relative flex h-[226px] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-[var(--o3-hairline)] bg-[radial-gradient(circle_at_50%_46%,#FFFFFF_0%,#E9EFF8_80%)] dark:bg-[radial-gradient(circle_at_50%_48%,#0E1D36_0%,#060A12_78%)]">
        <GlassParticleOrb state={orbState} tone="ice" size={180} showLines={lines} />
        <div className="absolute top-3 left-3">
          <GlassOrbBadge
            state={orbState}
            tone="ice"
            label={`助手 · ${meta.label}`}
            hint={meta.hint}
            onClick={() => {
              const idx = (ORB_STATES.findIndex((s) => s.id === orbState) + 1) % ORB_STATES.length
              setOrbState(ORB_STATES[idx].id)
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => setLines((v) => !v)}
          className="absolute top-3 right-3 cursor-pointer rounded-full border border-[var(--o3-hairline)] bg-[var(--o3-paper)]/80 px-2.5 py-1 text-[10.5px] font-medium text-[var(--o3-ink-muted)] backdrop-blur-md hover:text-[var(--o3-ink)]"
        >
          {lines ? '连线：开' : '连线：关'}
        </button>
        <span className="pointer-events-none absolute bottom-3 text-[10.5px] font-medium text-[#1D1D1F]/62 dark:text-white/62">
          滑过磁吸 · 单击波纹 · 拖拽弹性拉伸回弹
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {ORB_STATES.map((s) => {
          const active = s.id === orbState
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setOrbState(s.id)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                active
                  ? 'bg-[#007AFF] text-white dark:bg-[#0A84FF]'
                  : 'bg-black/[0.05] text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]'
              }`}
            >
              {s.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function buildExpandedStages(push: (t: { title: string; kind?: 'info' | 'success' }) => void): ExpandedStageDef[] {
  return [
    {
      id: 'pagination',
      category: 'navigation',
      verb: 'Page',
      title: 'GlassPagination',
      swift: 'Frosted Page Control',
      desc: '磨砂分页胶囊栏，包含圆形前后翻页按钮、省略折叠与高亮当前页。',
      snippet: `<GlassPagination page={page} totalPages={12} onPageChange={setPage} />`,
      backdrop: 'linen',
      render: () => <PaginationDemo />,
    },
    {
      id: 'glass-search',
      category: 'inputs',
      verb: 'Bud',
      title: 'GlassSearch（原版液滴分裂）',
      swift: 'bilalgursen/liquid-glass',
      desc: '融合原版 WebGL2 液滴分裂搜索框：点击展开分类液滴，输入时合并并支持异步结果层。',
      snippet: `<GlassSearch label="搜索" layers={layers} onAction={onPick} />`,
      backdrop: 'plain',
      render: () => (
        <div className="relative isolate flex h-[170px] w-full items-center justify-center rounded-[16px] bg-[linear-gradient(to_right,rgba(0,0,0,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.055)_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]">
          <GlassSearchDemo />
        </div>
      ),
    },
    {
      id: 'glass-field-input',
      category: 'inputs',
      verb: 'Shake',
      title: 'GlassFieldInput（原版校验抖动）',
      swift: 'bilalgursen/liquid-glass + @ui-sdk/react',
      desc: '基于 @ui-sdk/react/field，校验失败时触发横向抖动并弹出胶囊错误提示。',
      snippet: `<GlassField name="email"><GlassFieldInput required /><GlassInputError match="valueMissing">必填</GlassInputError></GlassField>`,
      backdrop: 'alpine',
      render: () => <GlassFieldShakeDemo />,
    },
    {
      id: 'weather-widget',
      category: 'widgets',
      verb: 'Roll',
      title: 'GlassWeatherWidget',
      swift: 'macOS Desktop Weather Widget',
      desc: '桌面天气小组件：切换城市时通过原版 GlassCounter 鼓轮滚动温度并更新温差进度条。',
      snippet: `<GlassWeatherWidget />`,
      backdrop: 'ocean',
      render: () => <GlassWeatherWidget />,
    },
    {
      id: 'stats-widget',
      category: 'widgets',
      verb: 'Sparkline',
      title: 'GlassStatsWidget',
      swift: 'KPI Card + Interactive Chart',
      desc: '苹果中性风格数据卡片，支持周期切换、鼓轮数字过渡与 SVG 折线悬停读数。',
      snippet: `<GlassStatsWidget title="组件调用量" />`,
      backdrop: 'alpine',
      render: () => <GlassStatsWidget />,
    },
    {
      id: 'calendar-widget',
      category: 'widgets',
      verb: 'Schedule',
      title: 'GlassCalendarWidget',
      swift: 'macOS Month Calendar Widget',
      desc: '紧凑月历小组件，含翻月切换、今日描边环、选中高亮与事件标记点。',
      snippet: `<GlassCalendarWidget eventDays={[5, 11, 15, 20, 24]} />`,
      backdrop: 'linen',
      render: () => <GlassCalendarWidget />,
    },
    {
      id: 'music-mini-bar',
      category: 'widgets',
      verb: 'Stream',
      title: 'GlassMusicMiniBar',
      swift: 'Floating Audio Mini-Bar',
      desc: '底部悬浮音频迷你条：带 4 段均衡器脉动动画、播放暂停与可点击进度条。',
      snippet: `<GlassMusicMiniBar title="Morning Mist" artist="Studio Ambient" />`,
      backdrop: 'forest',
      render: () => <GlassMusicMiniBar />,
    },
    {
      id: 'control-center',
      category: 'widgets',
      verb: 'Toggle',
      title: 'GlassControlCenter',
      swift: 'macOS Tahoe Control Center',
      desc: '控制中心快捷开关与实时亮度/音量滑动条模块，遵循苹果原生蓝/青/靛语义色。',
      snippet: `<GlassControlCenter />`,
      backdrop: 'bands',
      render: () => <GlassControlCenter />,
    },
    {
      id: 'notification-stack',
      category: 'widgets',
      verb: 'Stack',
      title: 'GlassNotificationStack',
      swift: 'Notification Center Stack',
      desc: '仿 macOS 通知中心可折叠堆叠卡片，点击展开全部并支持逐条忽略与恢复。',
      snippet: `<GlassNotificationStack />`,
      backdrop: 'ocean',
      render: () => <GlassNotificationStack />,
    },
    {
      id: 'pricing-card',
      category: 'widgets',
      verb: 'Compare',
      title: 'GlassPricingCard',
      swift: 'Translucent SaaS Tier Card',
      desc: '通用定价卡片：结合 GlassTabs 月/年切换与 GlassCounter 价格鼓轮滚动。',
      snippet: `<GlassPricingCard onSelect={(cycle) => ...} />`,
      backdrop: 'linen',
      render: () => <GlassPricingCard onSelect={(c) => push({ title: `已选${c === 'yearly' ? '年度' : '月度'}方案`, kind: 'success' })} />,
    },
    {
      id: 'upstream-popups',
      category: 'overlays',
      verb: 'Morph / Unfold',
      title: 'GlassDropdown, Popover & Menu',
      swift: 'bilalgursen/liquid-glass Popups',
      desc: '原版形态变形浮层三件套：按钮居中变形下拉、原地弹性展开浮层与带子菜单的下拉生长菜单。',
      snippet: `<GlassDropdownMenu over="center">...</GlassDropdownMenu>`,
      backdrop: 'plain',
      render: () => (
        <div className="relative isolate flex h-[160px] w-full items-center justify-center rounded-[16px] bg-[linear-gradient(to_right,rgba(0,0,0,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.055)_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]">
          <UpstreamPopupsDemo />
        </div>
      ),
    },
    {
      id: 'jarvis-particle-orb',
      category: 'motion',
      verb: 'Presence',
      title: 'GlassParticleOrb & GlassOrbBadge',
      swift: '3D Fibonacci Particle Core',
      desc: '参考贾维斯全息核的纯球体 3D 粒子球（内核与外壳共 376 粒 + 稀疏晶格连线 + 极向扫描光带）：默认深海冰蓝，颜色与动效随待机/聆听/思考/回应/完成/出错自动切换，支持悬停磁吸、单击波纹、任意方向体积守恒拉伸回弹与外部 audioLevel 输入。',
      snippet: `<GlassParticleOrb state="idle" tone="ice" size={180} />\n<GlassOrbBadge state="thinking" label="思考中" />`,
      backdrop: 'plain',
      render: () => <ParticleOrbDemo />,
    },
    {
      id: 'samasante-loupe',
      category: 'motion',
      verb: 'Loupe',
      title: 'GlassLoupe',
      swift: 'samasante/liquid-glass Signal',
      desc: '通过 glassValue() 信号零重渲染驱动圆形折射放大镜，内置不透明底衬防止文字重影。',
      snippet: `<GlassLoupe size={108}>...</GlassLoupe>`,
      backdrop: 'plain',
      render: () => (
        <GlassLoupe size={104} className="h-[188px] w-full">
          <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:26px_26px] p-5 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]">
            <span className="text-[11px] font-medium text-[var(--o3-ink-muted)]">移动光标拖动折射放大镜</span>
            <div className="flex flex-col gap-1">
              <span className="text-[22px] font-semibold tracking-tight text-[var(--o3-ink)]">
                Refractive <span className="text-[#007AFF] dark:text-[#0A84FF]">Loupe</span>
              </span>
              <span className="text-[12px] text-[var(--o3-ink-muted)]">SDF 凸透镜实时弯曲网格线与彩色条带</span>
            </div>
            <div className="flex gap-2">
              <span className="h-2.5 w-10 rounded-full bg-[#007AFF]" />
              <span className="h-2.5 w-10 rounded-full bg-[#30B0C7]" />
              <span className="h-2.5 w-10 rounded-full bg-[#34C759]" />
              <span className="h-2.5 w-10 rounded-full bg-[#FF9500]" />
            </div>
          </div>
        </GlassLoupe>
      ),
    },
  ]
}
