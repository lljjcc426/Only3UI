import { useState } from 'react'
import { Bluetooth, Moon, Radio, Sun, Volume2, Wifi } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

/**
 * GlassControlCenter — macOS Tahoe inspired quick-control tiles and live spring
 * level bars built with Only3UI glass tokens and Apple system colors.
 */
export function GlassControlCenter({ className }: { className?: string }) {
  const [wifi, setWifi] = useState(true)
  const [bt, setBt] = useState(true)
  const [airdrop, setAirdrop] = useState(false)
  const [focus, setFocus] = useState(true)
  const [display, setDisplay] = useState(72)
  const [volume, setVolume] = useState(48)

  const toggles = [
    { id: 'wifi', label: 'Wi-Fi', sub: wifi ? 'Studio-5G' : '已关闭', active: wifi, icon: Wifi, toggle: () => setWifi((v) => !v), tone: 'bg-[#007AFF] text-white' },
    { id: 'bt', label: '蓝牙', sub: bt ? '已开启' : '已关闭', active: bt, icon: Bluetooth, toggle: () => setBt((v) => !v), tone: 'bg-[#007AFF] text-white' },
    { id: 'airdrop', label: '隔空投送', sub: airdrop ? '所有人' : '仅联系人', active: airdrop, icon: Radio, toggle: () => setAirdrop((v) => !v), tone: 'bg-[#30B0C7] text-white' },
    { id: 'focus', label: '专注模式', sub: focus ? '勿扰' : '已关闭', active: focus, icon: Moon, toggle: () => setFocus((v) => !v), tone: 'bg-[#5856D6] text-white' },
  ]

  return (
    <div className={cn('grid w-full max-w-[330px] grid-cols-2 gap-2.5', className)}>
      <GlassCard preset="card" forceMaterial radius={20} className="col-span-1 p-2.5">
        <div className="flex flex-col gap-2">
          {toggles.slice(0, 2).map((t) => {
            const Icon = t.icon
            return (
              <button key={t.id} type="button" onClick={t.toggle} className="flex cursor-pointer items-center gap-2 rounded-[12px] p-1 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]">
                <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full transition-colors', t.active ? t.tone : 'bg-black/[0.09] text-[var(--o3-ink-muted)] dark:bg-white/[0.14]')}>
                  <Icon className="size-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[11.5px] font-semibold text-[var(--o3-ink)]">{t.label}</span>
                  <span className="block truncate text-[10px] text-[var(--o3-ink-muted)]">{t.sub}</span>
                </span>
              </button>
            )
          })}
        </div>
      </GlassCard>

      <GlassCard preset="card" forceMaterial radius={20} className="col-span-1 p-2.5">
        <div className="flex flex-col gap-2">
          {toggles.slice(2).map((t) => {
            const Icon = t.icon
            return (
              <button key={t.id} type="button" onClick={t.toggle} className="flex cursor-pointer items-center gap-2 rounded-[12px] p-1 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]">
                <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full transition-colors', t.active ? t.tone : 'bg-black/[0.09] text-[var(--o3-ink-muted)] dark:bg-white/[0.14]')}>
                  <Icon className="size-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[11.5px] font-semibold text-[var(--o3-ink)]">{t.label}</span>
                  <span className="block truncate text-[10px] text-[var(--o3-ink-muted)]">{t.sub}</span>
                </span>
              </button>
            )
          })}
        </div>
      </GlassCard>

      <GlassCard preset="card" forceMaterial radius={18} className="col-span-2 px-3.5 py-2.5">
        <div className="flex flex-col gap-2.5">
          <LevelBar icon={<Sun className="size-3.5" />} label="显示器" value={display} onChange={setDisplay} />
          <LevelBar icon={<Volume2 className="size-3.5" />} label="声音" value={volume} onChange={setVolume} />
        </div>
      </GlassCard>
    </div>
  )
}

function LevelBar({
  icon,
  label,
  value,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  value: number
  onChange: (next: number) => void
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--o3-ink)]">
        <span>{label}</span>
        <span className="text-[var(--o3-ink-muted)] tabular-nums">{value}%</span>
      </div>
      <div className="relative flex h-6 items-center overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
        <div
          className="pointer-events-none h-full rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] transition-[width] duration-150 dark:bg-white/90"
          style={{ width: `${value}%` }}
        />
        <span className="pointer-events-none absolute left-2 text-[#1D1D1F]">{icon}</span>
        <input
          type="range"
          min={8}
          max={100}
          value={value}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  )
}
