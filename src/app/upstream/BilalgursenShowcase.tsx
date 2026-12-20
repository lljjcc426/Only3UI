import { Field, FieldLabel } from '@ui-sdk/react/field'
import { createDateInputController } from '@ui-sdk/react/date-input'
import {
  AlarmClock,
  Archive,
  ArrowLeft,
  ArrowUp,
  Bell,
  BellOff,
  ChevronDown,
  Clock,
  Cloud,
  Copy,
  Download,
  Ellipsis,
  Flag,
  Folder,
  FolderInput,
  Heart,
  LayoutGrid,
  List,
  Mail,
  MailOpen,
  Moon,
  Navigation,
  Pencil,
  Play,
  RotateCcw,
  Rows3,
  Share2,
  Sunrise,
  Tag,
  Trash2,
  Users,
  Zap,
} from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/vendor/liquid-glass/glass-accordion'
import { GlassActionButton } from '@/vendor/liquid-glass/glass-action-button'
import { GlassBadge } from '@/vendor/liquid-glass/glass-badge'
import { GlassButton } from '@/vendor/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/vendor/liquid-glass/glass-button-group'
import { GlassCard } from '@/vendor/liquid-glass/glass-card'
import {
  GlassCarousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem,
  GlassCarouselPlay,
  GlassCarouselSlides,
} from '@/vendor/liquid-glass/glass-carousel'
import { GlassCounter } from '@/vendor/liquid-glass/glass-counter'
import { GlassDateReel } from '@/vendor/liquid-glass/glass-date-reel'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
  createConfirm,
} from '@/vendor/liquid-glass/glass-dialog'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/vendor/liquid-glass/glass-dropdown-menu'
import { GlassInput, GlassInputError } from '@/vendor/liquid-glass/glass-input'
import { followGlass } from '@/vendor/liquid-glass/glass-layer'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/vendor/liquid-glass/glass-menu'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/vendor/liquid-glass/glass-popover'
import { GlassSearch, type GlassSearchLayer } from '@/vendor/liquid-glass/glass-search'
import { GlassSelect } from '@/vendor/liquid-glass/glass-select'
import { GlassSlideToConfirm } from '@/vendor/liquid-glass/glass-slide-to-confirm'
import { GlassTabs } from '@/vendor/liquid-glass/glass-tabs'
import { GlassToaster, createToaster } from '@/vendor/liquid-glass/glass-toast'
import { Checkbox } from '@/vendor/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/vendor/liquid-glass/controls/RangeSlider'
import { Switch } from '@/vendor/liquid-glass/controls/Switch'
import { FineGrid, UpstreamCard } from './UpstreamStage'

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const pad = (n: number) => String(n).padStart(2, '0')
const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
const atDaysFromNow = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return isoLocal(d)
}
const nextMondayOffset = () => (8 - new Date().getDay()) % 7 || 7

const MARQUEE_COLOURS = ['#007AFF', '#30B0C7', '#34C759', '#FF9500', '#FF3B30', '#5856D6']
const EDGE_FADE_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`
const EDGE_FADE_STYLE: CSSProperties = {
  maskImage: EDGE_FADE_SVG,
  WebkitMaskImage: EDGE_FADE_SVG,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

function PillMarqueeRow({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...MARQUEE_COLOURS, ...MARQUEE_COLOURS].map((_, i) => MARQUEE_COLOURS[(i + shift) % MARQUEE_COLOURS.length])
  return (
    <div
      data-glass-marquee
      className="flex w-max"
      style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full opacity-90" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

function GlassCardDemo() {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  const events = [
    { title: '设计评审', note: '10:00 · Studio', colour: '#007AFF' },
    { title: '组件回归', note: '14:30 · Room 4', colour: '#FF9500' },
  ]
  return (
    <div className="relative flex w-full items-center justify-center gap-5 py-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={EDGE_FADE_STYLE}>
        <PillMarqueeRow shift={0} seconds={40} />
        <PillMarqueeRow shift={3} seconds={48} reverse />
      </div>
      <GlassCard live className="flex size-44 flex-col justify-between p-4 text-neutral-900 dark:text-white">
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            Cupertino
            <Navigation className="size-2.5 fill-current" />
          </p>
          <p className="mt-0.5 text-[42px] leading-none font-light tracking-[-0.04em]">18°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <Cloud className="mb-1 size-4 fill-current" />
          <p>多云</p>
          <p className="opacity-60">H:21° L:13°</p>
        </div>
      </GlassCard>
      <GlassCard live className="hidden h-44 w-60 flex-col justify-between p-5 text-neutral-900 sm:flex dark:text-white">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">
            {today ? today.toLocaleDateString('zh-CN', { weekday: 'short' }) : '今天'}
          </p>
          <p className="text-[32px] leading-none font-semibold tracking-[-0.05em] tabular-nums">
            {today?.getDate() ?? '--'}
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          {events.map((e) => (
            <li key={e.title} className="flex items-stretch gap-2.5">
              <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }} />
              <span>
                <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                <span className="block text-[11px] font-medium opacity-60">{e.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  )
}

function GlassActionSweepDemo() {
  const [paid, setPaid] = useState(false)
  const [order, setOrder] = useState(0)
  return (
    <div className="relative isolate flex w-full flex-col items-center justify-center gap-5 py-4 text-center">
      <FineGrid />
      <p className="flex h-10 items-end text-[34px] font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
        {paid ? '已支付' : '¥298.00'}
      </p>
      <GlassActionButton
        resetKey={order}
        size="lg"
        material="tinted"
        className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#34C759] data-[state=success]:text-white dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30D158] dark:data-[state=success]:text-neutral-950"
        pendingLabel="处理中"
        successLabel="已完成"
        onAction={() => wait(650)}
        icon={<ArrowUp className="size-4" strokeWidth={2.2} />}
        sweep={{ from: 'center', colors: ['#0055CC', '#007AFF', '#5AC8FA', '#D6F2FF'], change: () => setPaid(true) }}
      >
        支付并触发波纹
      </GlassActionButton>
      <div className="h-6 text-[12px] text-neutral-500 dark:text-neutral-400">
        {paid ? (
          <button
            type="button"
            onClick={() => {
              setPaid(false)
              setOrder((n) => n + 1)
            }}
            className="inline-flex cursor-pointer items-center gap-1 underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
          >
            <RotateCcw className="size-3" />
            重置订单
          </button>
        ) : (
          '液滴合并 + sweepPage 全屏折射波纹'
        )}
      </div>
    </div>
  )
}

function GlassTabsCounterDemo() {
  const distance = { day: 8.4, week: 52.1, month: 214, year: 2480 }
  const [range, setRange] = useState<keyof typeof distance>('week')
  const [layout, setLayout] = useState<'list' | 'grid' | 'rows'>('grid')
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="text-center">
        <p className="text-[46px] leading-none font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          <GlassCounter value={distance[range]} locales="en-US" />
          <span className="ml-1.5 text-[20px] font-medium text-neutral-500">km</span>
        </p>
        <p className="mt-1.5 text-[12px] text-neutral-500 dark:text-neutral-400">点击或拖拽切换范围，数字鼓轮同步滚动</p>
      </div>
      <GlassTabs
        aria-label="统计周期"
        size="md"
        value={range}
        onValueChange={setRange}
        options={[
          { value: 'day', label: '日' },
          { value: 'week', label: '周' },
          { value: 'month', label: '月' },
          { value: 'year', label: '年' },
        ]}
      />
      <GlassTabs
        aria-label="布局模式"
        size="sm"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: 'list', label: '列表', icon: <List className="size-3.5" /> },
          { value: 'grid', label: '网格', icon: <LayoutGrid className="size-3.5" /> },
          { value: 'rows', label: '行', icon: <Rows3 className="size-3.5" /> },
        ]}
      />
    </div>
  )
}

function GlassDateReelDemo() {
  const labelId = useId()
  const [send] = useState(createDateInputController)
  const [value, setValue] = useState<string | null>(null)
  const when = value ? new Date(value) : null
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <span id={labelId} className="sr-only">
        计划时间
      </span>
      <GlassDateReel aria-labelledby={labelId} controller={send} defaultValue={atDaysFromNow(1)} minuteStep={5} onValueChange={setValue} />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton
          size="sm"
          material="tinted"
          className="bg-[#FF9500] text-white"
          onClick={() => send.setValue(atDaysFromNow(0).slice(0, 11) + pad(Math.min(23, new Date().getHours() + 1)) + ':00')}
        >
          一小时后
        </GlassButton>
        <GlassButton size="sm" onClick={() => send.setValue(atDaysFromNow(1))}>
          明早 09:00
        </GlassButton>
        <GlassButton size="sm" material="tinted" className="bg-[#007AFF] text-white" onClick={() => send.setValue(atDaysFromNow(nextMondayOffset()))}>
          下周一 09:00
        </GlassButton>
      </div>
      <p aria-live="polite" className="h-4 text-[12px] text-neutral-500 tabular-nums dark:text-neutral-400">
        {when ? when.toLocaleString('zh-CN', { weekday: 'short', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
      </p>
    </div>
  )
}

const CAROUSEL_SLIDES = [
  { title: 'Studio Slate', note: '石墨灰 · 低反光材质', bg: 'from-[#2C2C2E] to-[#1C1C1E]', ring: 'bg-white/12', dot: 'bg-[#0A84FF]' },
  { title: 'Pacific Blue', note: '系统蓝 · 主强调色', bg: 'from-[#007AFF] to-[#0055B8]', ring: 'bg-white/18', dot: 'bg-white' },
  { title: 'Mist Silver', note: '浅银雾 · 默认窗口基底', bg: 'from-[#E5E5EA] to-[#D1D1D6]', ring: 'bg-white/55', dot: 'bg-[#1D1D1F]' },
  { title: 'Mint Leaf', note: '系统绿 · 成功与确认', bg: 'from-[#34C759] to-[#248A3D]', ring: 'bg-white/18', dot: 'bg-white' },
  { title: 'Teal Horizon', note: '青瓷色 · 辅助高亮', bg: 'from-[#30B0C7] to-[#1F7F92]', ring: 'bg-white/20', dot: 'bg-white' },
  { title: 'Amber Glow', note: '琥珀橙 · 警示与焦点', bg: 'from-[#FF9500] to-[#C96C00]', ring: 'bg-white/18', dot: 'bg-white' },
]

function GlassToasterDemo() {
  const [toaster] = useState(() => createToaster())
  const countRef = useRef(0)
  useEffect(() => () => void toaster.dismiss(), [toaster])
  const items = [
    { title: '日程已创建', description: '周五 10:00 · 设计评审', action: '撤销' },
    { title: '组件包已导出', description: 'Only3UI tokens.css 已写入', action: '查看' },
    { title: '折射渲染就绪', description: 'WebGL2 共享引擎运行中', action: '关闭' },
  ]
  const trigger = () => {
    const item = items[countRef.current++ % items.length]
    toaster(item.title, { description: item.description, action: { label: item.action } })
  }
  return (
    <div className="relative isolate flex h-full w-full flex-col items-center justify-center gap-3">
      <FineGrid />
      <GlassButton size="lg" icon={<Bell className="size-4" />} iconPosition="start" onClick={trigger}>
        弹出层叠 Toast
      </GlassButton>
      <p className="text-[11.5px] text-neutral-500 dark:text-neutral-400">页面右上角将触发 gatherPage 凹陷与涟漪</p>
      <GlassToaster toaster={toaster} title="通知" />
    </div>
  )
}

function GlassDialogDemo() {
  const [boardName, setBoardName] = useState('Only3UI 发布清单')
  const [ask] = useState(() => createConfirm())
  const [emptied, setEmptied] = useState(false)
  const [suppress, setSuppress] = useState(false)
  const suppressRef = useRef(false)
  suppressRef.current = suppress

  const handleEmpty = async () => {
    if (suppressRef.current) {
      setEmptied(true)
      return
    }
    if (await ask()) setEmptied(true)
  }

  return (
    <div className="relative isolate flex w-full flex-wrap items-center justify-center gap-3">
      <FineGrid />
      <GlassDialog>
        <GlassDialogTrigger size="md" icon={<Pencil className="size-4" />} iconPosition="start">
          {boardName}
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>重命名看板</GlassDialogTitle>
          <GlassDialogDescription>协作成员将同步看到新的看板标题。</GlassDialogDescription>
          <form
            method="dialog"
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              const next = String(new FormData(e.currentTarget).get('name') ?? '').trim()
              if (next) setBoardName(next)
            }}
          >
            <input
              name="name"
              aria-label="看板名称"
              defaultValue={boardName}
              required
              autoComplete="off"
              className="-mx-2 h-11 rounded-full bg-current/8 px-4 text-[14px] outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007AFF]"
            />
            <GlassDialogFooter>
              <GlassDialogClose>取消</GlassDialogClose>
              <GlassDialogClose type="submit" variant="solid">
                保存
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>

      {emptied ? (
        <GlassButton size="md" icon={<RotateCcw className="size-4" />} iconPosition="start" onClick={() => setEmptied(false)}>
          恢复项目
        </GlassButton>
      ) : (
        <GlassButton size="md" icon={<Trash2 className="size-4" />} iconPosition="start" onClick={() => void handleEmpty()}>
          清空废纸篓
        </GlassButton>
      )}
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogIcon>
            <Trash2 className="size-5" />
          </GlassDialogIcon>
          <GlassDialogTitle>确定清空废纸篓？</GlassDialogTitle>
          <GlassDialogDescription>3 个归档项目将被永久移除，此操作无法撤销。</GlassDialogDescription>
          <div className="flex [&>div]:gap-2 [&_[role=checkbox]]:translate-y-0.5">
            <Checkbox label="下次不再询问" size="sm" checked={suppress} onChange={setSuppress} />
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>取消</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              确认清空
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}

function GlassInputDemo() {
  const [subscribed, setSubscribed] = useState('')
  const [missing, setMissing] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const slotRef = useRef<HTMLDivElement>(null)
  const room = missing || mismatch

  useLayoutEffect(() => {
    if (slotRef.current) followGlass(slotRef.current)
  }, [room])

  return (
    <div className="relative isolate flex w-full items-center justify-center py-6">
      <FineGrid />
      <form
        className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-center"
        onSubmit={(e) => {
          e.preventDefault()
          setSubscribed(String(new FormData(e.currentTarget).get('email') ?? ''))
        }}
      >
        <div className="relative min-w-0 flex-1">
          <Field name="email" className="relative">
            <FieldLabel className="absolute bottom-full mb-1.5 px-4 text-[12px] font-medium text-neutral-900 dark:text-white">
              邮箱（留空或输入无效地址测试抖动）
            </FieldLabel>
            <GlassInput
              size="lg"
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              clearable={false}
              start={<Mail className="size-4" />}
              onValueChange={() => setSubscribed('')}
              className="w-full"
            />
            <div className="absolute inset-x-0 top-full mt-2">
              <GlassInputError match="valueMissing" onShownChange={setMissing}>
                请输入邮箱地址。
              </GlassInputError>
              <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
                请输入有效的邮箱格式。
              </GlassInputError>
            </div>
          </Field>
        </div>
        <div ref={slotRef} className={`self-center transition-transform duration-250 ${room ? 'max-sm:translate-y-11' : ''}`}>
          <GlassButton type="submit" size="lg" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {subscribed ? '已提交' : '订阅'}
          </GlassButton>
        </div>
      </form>
    </div>
  )
}

const SEARCH_FILES = ['DesignTokens.json', 'GlassLayer.tsx', 'OpticsGuide.md', 'MotionCurve.ts', 'ReleaseNotes.md']
const SEARCH_LAYERS: GlassSearchLayer[] = [
  {
    value: 'components',
    label: '组件',
    icon: <LayoutGrid className="size-4" />,
    items: [
      { value: 'button', label: 'GlassButton', keywords: ['press'] },
      { value: 'tabs', label: 'GlassTabs', keywords: ['lens'] },
      { value: 'carousel', label: 'GlassCarousel', keywords: ['reel'] },
      { value: 'accordion', label: 'GlassAccordion', keywords: ['tiles'] },
    ],
  },
  {
    value: 'files',
    label: '文件',
    icon: <Folder className="size-4" />,
    search: (query, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(
          () =>
            resolve(
              SEARCH_FILES.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({
                value: name,
                label: name,
                description: 'src/vendor',
              })),
            ),
          450,
        )
        signal.addEventListener('abort', () => clearTimeout(id))
      }),
  },
  {
    value: 'people',
    label: '作者',
    icon: <Users className="size-4" />,
    items: [
      { value: 'bilal', label: 'Bilal Abdullah Gürşen', description: 'bilalgursen/liquid-glass' },
      { value: 'sam', label: 'Sam Asante', description: 'samasante/liquid-glass' },
      { value: 'max', label: 'Max Rovensky', description: 'rdev/liquid-glass-react' },
    ],
  },
  {
    value: 'actions',
    label: '操作',
    icon: <Zap className="size-4" />,
    items: [
      { value: 'tokens', label: '重新生成 tokens', keywords: ['build'] },
      { value: 'dark', label: '切换深色外观', keywords: ['theme'] },
    ],
  },
]

function GlassControlsDemo() {
  const [notif, setNotif] = useState(true)
  const [brightness, setBrightness] = useState(56)
  const [remember, setRemember] = useState(true)
  const [circle, setCircle] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Switch label="通知横幅" description="系统声音与锁屏摘要" checked={notif} onChange={setNotif} />
      <RangeSlider label="显示器亮度" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
      <div className="flex flex-wrap gap-6 pt-1">
        <Checkbox label="记住此设备" checked={remember} onChange={setRemember} />
        <Checkbox label="圆形复选" shape="circle" checked={circle} onChange={setCircle} />
      </div>
    </div>
  )
}

function GlassPopoverDemo() {
  const [picked, setPicked] = useState<string | null>(null)
  const times = [
    { id: 'hour', label: '一小时后', icon: AlarmClock },
    { id: 'tonight', label: '今晚 20:00', icon: Moon },
    { id: 'tomorrow', label: '明天早上', icon: Sunrise },
  ]
  return (
    <div className="relative isolate flex w-full items-center justify-center">
      <FineGrid />
      <GlassPopover>
        <GlassPopoverTrigger>
          <AlarmClock className="size-4" />
          {times.find((t) => t.id === picked)?.label ?? '稍后提醒我'}
        </GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>设置提醒</GlassPopoverTitle>
          <GlassPopoverDescription>到点发送一条通知，不重复打扰。</GlassPopoverDescription>
          <div className="flex flex-col gap-1.5">
            {times.map(({ id, label, icon: Icon }) => (
              <GlassPopoverClose key={id} className="justify-start px-4" onClick={() => setPicked(id)}>
                <Icon className="size-4" />
                {label}
              </GlassPopoverClose>
            ))}
          </div>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}

export function BilalgursenShowcase() {
  const [selectVal, setSelectVal] = useState<string | null>('express')
  const [openedSearch, setOpenedSearch] = useState<string | null>(null)
  const [month, setMonth] = useState('12 月')
  useEffect(() => {
    setMonth(new Intl.DateTimeFormat('zh-CN', { month: 'long' }).format(new Date()))
  }, [])

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <UpstreamCard
        source="bilalgursen"
        verb="Press"
        name="GlassButton (Clear & Tinted)"
        description="原版 WebGL2 按压膨胀与边缘折射按钮：clear 模式下直接弯曲细网格，tinted 模式继承按钮自身背景色叠加高光与阴影。"
        importSnippet="import { GlassButton } from '@/vendor/liquid-glass'"
      >
        <div className="relative isolate flex w-full flex-col items-center gap-6">
          <FineGrid />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <GlassButton size="xl" tint={0} icon={<Play className="size-4" />} iconPosition="start">
              Play
            </GlassButton>
            <GlassButton material="tinted" size="lg" className="bg-[#007AFF] text-white">
              Continue
            </GlassButton>
            <GlassButton material="tinted" size="lg" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
              Publish
            </GlassButton>
            <GlassButton material="tinted" size="lg" className="bg-[#FF3B30] text-white">
              Delete
            </GlassButton>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <GlassButton material="tinted" size="sm" className="bg-[#34C759] text-white">
              SM
            </GlassButton>
            <GlassButton material="tinted" size="md" className="bg-[#34C759] text-white">
              MD
            </GlassButton>
            <GlassButton material="tinted" size="lg" className="bg-[#34C759] text-white">
              LG
            </GlassButton>
            <GlassButton material="tinted" size="xl" className="bg-[#34C759] text-white">
              XL
            </GlassButton>
          </div>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Merge + Sweep"
        name="GlassActionButton & sweepPage"
        description="箭头作为独立液滴，按压后融入主按钮；结合 glass-sweep.ts（源自 glimm / Distortion Waves），完成态从按钮中心扩散全屏折射波纹。"
        importSnippet="import { GlassActionButton } from '@/vendor/liquid-glass'"
      >
        <GlassActionSweepDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Travel + Roll"
        name="GlassTabs & GlassCounter"
        description="选中项以放大镜透镜平滑滑动并折射经过的文字；GlassCounter 让数字按鼓轮逐位滚动。"
        importSnippet="import { GlassTabs, GlassCounter } from '@/vendor/liquid-glass'"
      >
        <GlassTabsCounterDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Drag + Mirror"
        name="GlassSlideToConfirm"
        description="左为紧凑 xl 滑轨（带发送中与成功态回弹），右为无底轨 fill={false} + mirror 镜像边缘反光。"
        importSnippet="import { GlassSlideToConfirm } from '@/vendor/liquid-glass'"
      >
        <div className="flex w-full flex-col items-center gap-4">
          <GlassSlideToConfirm className="w-full max-w-[270px]" size="lg" pendingLabel="发送中" successLabel="已发送" resetAfter={2400} onConfirm={() => wait(900)}>
            向右滑动发送
          </GlassSlideToConfirm>
          <div className="flex w-full max-w-[270px] flex-col gap-2">
            <div className="h-10 rounded-full bg-[#FF9500]/90 text-center text-[13px] leading-10 font-semibold text-white">
              橙色参照源（观察下方滑块镜像）
            </div>
            <GlassSlideToConfirm
              size="lg"
              fill={false}
              mirror
              icon={<span className="size-5 rounded bg-current" />}
              fillClassName="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              successLabel="已停止"
              resetAfter={2200}
              onConfirm={() => {}}
            >
              滑动停止
            </GlassSlideToConfirm>
          </div>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Hold (Live)"
        name="GlassCard"
        description="开启 live 逐帧采样后方滚动色块，直观展示原版倒角对移动色带的实时弯曲与折射。"
        importSnippet="import { GlassCard } from '@/vendor/liquid-glass'"
        span={2}
      >
        <GlassCardDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Share"
        name="GlassButtonGroup"
        description="多个相关操作共享同一块玻璃主体；悬停 Back/Snooze 展开文字（reveal），右侧三点挂载 GlassMenu。"
        importSnippet="import { GlassButtonGroup, GlassButtonGroupItem } from '@/vendor/liquid-glass'"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid />
          <GlassButtonGroup aria-label="邮件操作">
            <GlassButtonGroup className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
              <GlassButtonGroupItem reveal="返回">
                <ArrowLeft className="size-4" />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassButtonGroup>
              <GlassButtonGroupItem reveal="归档">
                <Archive className="size-4" />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem reveal="举报">
                <Flag className="size-4" />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassButtonGroup material="clear">
              <GlassButtonGroupItem reveal="稍后">
                <Clock className="size-4" />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassMenu>
              <GlassButtonGroup>
                <GlassMenuTrigger asChild>
                  <GlassButtonGroupItem aria-label="更多" className="px-0">
                    <Ellipsis className="size-4" />
                  </GlassButtonGroupItem>
                </GlassMenuTrigger>
              </GlassButtonGroup>
              <GlassMenuContent align="end">
                <GlassMenuItem>
                  <MailOpen className="size-4" />
                  标为已读
                </GlassMenuItem>
                <GlassMenuItem>
                  <Tag className="size-4" />
                  添加标签
                </GlassMenuItem>
                <GlassMenuItem>
                  <BellOff className="size-4" />
                  会话静音
                </GlassMenuItem>
                <GlassMenuSeparator />
                <GlassMenuItem destructive>
                  <Trash2 className="size-4" />
                  删除
                </GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </GlassButtonGroup>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Flow"
        name="GlassBadge"
        description="原版跑马灯折射徽章：文字在玻璃胶囊内连续滚动（上游默认跑马灯效果），悬停卡片可加速。"
        importSnippet="import { GlassBadge } from '@/vendor/liquid-glass'"
      >
        <div className="relative w-full max-w-xs rounded-[24px] border border-black/12 bg-white/80 p-6 dark:border-white/15 dark:bg-white/[0.05]">
          <p className="text-[22px] font-semibold tracking-tight text-neutral-900 dark:text-white">{month}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            包含 Slider、Switch 与 Checkbox 在内的整套液态玻璃组件已原样迁入 src/vendor。
          </p>
          <GlassBadge className="absolute -top-2.5 -right-2.5 bg-[#FF9500]">New</GlassBadge>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Morph"
        name="GlassDropdownMenu"
        description="over=&quot;center&quot; 让按钮本体直接展开并变形为居中下拉菜单，关闭时反向折叠。"
        importSnippet="import { GlassDropdownMenu } from '@/vendor/liquid-glass/glass-dropdown-menu'"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid />
          <GlassDropdownMenu over="center">
            <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
              选项
              <ChevronDown className="size-4 opacity-60" />
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem>
                <Pencil className="size-4" />
                重命名
              </GlassDropdownMenuItem>
              <GlassDropdownMenuItem>
                <Copy className="size-4" />
                创建副本
              </GlassDropdownMenuItem>
              <GlassDropdownMenuItem>
                <Share2 className="size-4" />
                分享链接
              </GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem destructive>
                <Trash2 className="size-4" />
                删除
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Unfold"
        name="GlassPopover"
        description="触发按钮释放文案并就地弹性展开为提示浮层，点击选项后自动折回按钮。"
        importSnippet="import { GlassPopover } from '@/vendor/liquid-glass/glass-popover'"
      >
        <GlassPopoverDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Grow + Sub"
        name="GlassMenu"
        description="圆形三点触发器的玻璃体向下拉出为菜单，内置 GlassMenuSub 多级子菜单与破坏性操作项。"
        importSnippet="import { GlassMenu, GlassMenuSub } from '@/vendor/liquid-glass/glass-menu'"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid />
          <GlassMenu>
            <GlassMenuTrigger aria-label="更多操作" className="w-12 px-0">
              <Ellipsis className="size-4" />
            </GlassMenuTrigger>
            <GlassMenuContent align="center">
              <GlassMenuItem>
                <Heart className="size-4" />
                收藏到资料库
              </GlassMenuItem>
              <GlassMenuItem>
                <Share2 className="size-4" />
                分享
              </GlassMenuItem>
              <GlassMenuItem>
                <Download className="size-4" />
                下载文件
              </GlassMenuItem>
              <GlassMenuSub>
                <GlassMenuSubTrigger>
                  <FolderInput className="size-4" />
                  移动到
                </GlassMenuSubTrigger>
                <GlassMenuSubContent>
                  <GlassMenuItem>常用</GlassMenuItem>
                  <GlassMenuItem>归档</GlassMenuItem>
                  <GlassMenuItem>新建文件夹…</GlassMenuItem>
                </GlassMenuSubContent>
              </GlassMenuSub>
              <GlassMenuSeparator />
              <GlassMenuItem destructive>
                <Trash2 className="size-4" />
                删除
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Stretch"
        name="GlassSelect"
        description="打开下拉列表时按钮与菜单之间拉出一段液态颈部并断开，列表项依序浮现。"
        importSnippet="import { GlassSelect } from '@/vendor/liquid-glass/glass-select'"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid offsetY={12} />
          <GlassSelect
            label="配送方式"
            placeholder="请选择速度"
            options={[
              { value: 'standard', label: '标准配送' },
              { value: 'express', label: '加急快件' },
              { value: 'same-day', label: '当日达' },
              { value: 'pickup', label: '门店自提（今日休息）', disabled: true },
            ]}
            value={selectVal}
            onValueChange={setSelectVal}
          />
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Rise + Confirm"
        name="GlassDialog & createConfirm"
        description="同时提供表单弹窗（method=&quot;dialog&quot;）与 Promise 式确认对话框（alert 模式默认聚焦取消）。"
        importSnippet="import { GlassDialog, createConfirm } from '@/vendor/liquid-glass/glass-dialog'"
      >
        <GlassDialogDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Gather"
        name="GlassToaster"
        description="每次弹出通知，屏幕右上角触发 gatherPage 凹陷与涟漪；多条通知自动叠堆并支持展开与滑动消除。"
        importSnippet="import { GlassToaster, createToaster } from '@/vendor/liquid-glass/glass-toast'"
      >
        <GlassToasterDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Shake"
        name="GlassInput & GlassInputError"
        description="基于 @ui-sdk/react/field，空值或邮箱格式错误时容器抖动并在底部弹出胶囊提示，下方按钮同步平滑让位。"
        importSnippet="import { GlassInput, GlassInputError } from '@/vendor/liquid-glass/glass-input'"
        span={2}
      >
        <GlassInputDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Bud"
        name="GlassSearch"
        description="点击输入框后分类筛选层以液滴形式分裂出尾部，输入关键词自动合并并支持异步搜索层（Files 延迟 450ms 返回）。"
        importSnippet="import { GlassSearch } from '@/vendor/liquid-glass/glass-search'"
        span={2}
        stageClassName="min-h-[340px]"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid />
          <GlassSearch
            label="搜索"
            placeholder={openedSearch ? `已打开 ${openedSearch}，继续搜索` : '点击展开分类液滴，或输入 Glass'}
            layers={SEARCH_LAYERS}
            limit={3}
            className="w-full max-w-md"
            onAction={(item) => setOpenedSearch(item.label)}
          />
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Part"
        name="GlassAccordion (tiles)"
        description="选中项从整体中分离并加大圆角，高度弹性展开的同时正文由模糊转为清晰。"
        importSnippet="import { GlassAccordion } from '@/vendor/liquid-glass/glass-accordion'"
        stageClassName="min-h-[340px]"
      >
        <div className="relative isolate flex w-full items-center justify-center">
          <FineGrid rows={9} />
          <GlassAccordion variant="tiles" defaultValue={['engine']} className="w-full max-w-md">
            {[
              {
                value: 'engine',
                q: '如何实现实时背景折射？',
                a: '通过 dom-snapshot.ts 绘制宿主后方的 DOM 快照并上传为 WebGL2 纹理，在同一着色器内完成圆角 SDF 折射与色散。',
              },
              {
                value: 'deps',
                q: '原版组件依赖哪些外部包？',
                a: '仅依赖 React 19、Tailwind CSS v4 以及 @ui-sdk/core / @ui-sdk/react 的无障碍状态原语。',
              },
              {
                value: 'fallback',
                q: '无 WebGL2 时如何降级？',
                a: '组件在 data-glass-ready 置位前自动保留 CSS backdrop-filter 磨砂回退层。',
              },
            ].map((item) => (
              <GlassAccordionItem key={item.value} value={item.value}>
                <GlassAccordionTrigger>{item.q}</GlassAccordionTrigger>
                <GlassAccordionContent>{item.a}</GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordion>
        </div>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Roll"
        name="GlassDateReel"
        description="惯性滚轮日期时间选择器，拖过年界产生橡皮筋拉伸，外部按钮可通过 UI SDK controller 联动滚轮逐列到位。"
        importSnippet="import { GlassDateReel } from '@/vendor/liquid-glass/glass-date-reel'"
        stageClassName="min-h-[340px]"
      >
        <GlassDateReelDemo />
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Slide + Bend"
        name="GlassCarousel"
        description="支持拖拽、轻拂、键盘方向键与自动播放进度条；两侧卡片随距离缩小淡出并带有轻微景深失焦。"
        importSnippet="import { GlassCarousel } from '@/vendor/liquid-glass/glass-carousel'"
        span={2}
        stageClassName="px-0 py-8"
      >
        <GlassCarousel aria-label="系统色彩卡片" interval={3200} defaultPage={1} slideSize="min(72cqw, 260px)">
          <GlassCarouselSlides bend>
            {CAROUSEL_SLIDES.map((s) => (
              <GlassCarouselItem key={s.title}>
                <article className="grid gap-2.5">
                  <div className={`relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br p-4 ${s.bg}`}>
                    <span className={`size-9 rounded-full ${s.ring}`} />
                    <div className="flex items-center justify-between">
                      <span className="h-1.5 w-12 rounded-full bg-white/40" />
                      <span className={`size-2.5 rounded-full ${s.dot}`} />
                    </div>
                  </div>
                  <div className="px-1">
                    <h4 className="truncate text-[13px] font-semibold text-neutral-900 dark:text-white">{s.title}</h4>
                    <p className="truncate text-[11.5px] text-neutral-500 dark:text-neutral-400">{s.note}</p>
                  </div>
                </article>
              </GlassCarouselItem>
            ))}
          </GlassCarouselSlides>
          <GlassCarouselControls className="justify-center">
            <GlassCarouselPlay />
            <GlassCarouselIndicators />
          </GlassCarouselControls>
        </GlassCarousel>
      </UpstreamCard>

      <UpstreamCard
        source="bilalgursen"
        verb="Control Runtime"
        name="Switch, RangeSlider & Checkbox"
        description="原版 controls/ 目录下的独立 Canvas 物理控件：带速度拉伸与圆角折射贴图的 Switch、滑轨 RangeSlider 与 Checkbox。"
        importSnippet="import { Switch } from '@/vendor/liquid-glass/controls/Switch'"
        span={2}
      >
        <GlassControlsDemo />
      </UpstreamCard>
    </div>
  )
}
