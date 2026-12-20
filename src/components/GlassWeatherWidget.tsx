import { useState } from 'react'
import { Cloud, CloudRain, Droplets, Navigation, Sun, Wind } from 'lucide-react'
import { GlassCounter } from '@/vendor/liquid-glass/glass-counter'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

export interface WeatherCity {
  id: string
  name: string
  temp: number
  low: number
  high: number
  condition: string
  icon: 'sun' | 'cloud' | 'rain'
  humidity: string
  wind: string
}

const DEFAULT_CITIES: WeatherCity[] = [
  { id: 'cupertino', name: 'Cupertino', temp: 21, low: 14, high: 24, condition: '晴朗', icon: 'sun', humidity: '42%', wind: '9 km/h' },
  { id: 'tokyo', name: '东京', temp: 16, low: 11, high: 19, condition: '多云', icon: 'cloud', humidity: '58%', wind: '14 km/h' },
  { id: 'london', name: '伦敦', temp: 11, low: 8, high: 13, condition: '小雨', icon: 'rain', humidity: '79%', wind: '21 km/h' },
]

/**
 * GlassWeatherWidget — macOS desktop Liquid Glass weather card featuring GlassCounter
 * rolling temperatures, city pills, and a clean thermal range bar.
 */
export function GlassWeatherWidget({
  cities = DEFAULT_CITIES,
  className,
}: {
  cities?: WeatherCity[]
  className?: string
}) {
  const [activeId, setActiveId] = useState(cities[0]?.id ?? '')
  const city = cities.find((c) => c.id === activeId) ?? cities[0]
  if (!city) return null

  const Icon = city.icon === 'sun' ? Sun : city.icon === 'rain' ? CloudRain : Cloud
  const span = Math.max(1, city.high - city.low)
  const pct = Math.max(8, Math.min(92, ((city.temp - city.low) / span) * 100))

  return (
    <GlassCard preset="card" forceMaterial radius={24} className={cn('w-full max-w-[292px] p-4.5', className)}>
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1 text-[13px] font-semibold text-[var(--o3-ink)]">
              <span>{city.name}</span>
              <Navigation className="size-3 fill-current opacity-70" />
            </div>
            <div className="mt-1 flex items-baseline gap-0.5 text-[42px] leading-none font-light tracking-[-0.04em] text-[var(--o3-ink)] tabular-nums">
              <GlassCounter value={city.temp} />
              <span className="text-[24px] opacity-65">°</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <span className="flex size-9 items-center justify-center rounded-full bg-black/[0.05] text-[#007AFF] dark:bg-white/[0.1] dark:text-[#64B5FF]">
              <Icon className="size-5" />
            </span>
            <span className="text-[12px] font-medium text-[var(--o3-ink)]">{city.condition}</span>
          </div>
        </div>

        {/* High / Low range bar */}
        <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--o3-ink-muted)] tabular-nums">
          <span>{city.low}°</span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#30B0C7] via-[#007AFF] to-[#FF9500]"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span>{city.high}°</span>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--o3-hairline)] pt-2.5 text-[11px] text-[var(--o3-ink-muted)]">
          <span className="inline-flex items-center gap-1">
            <Droplets className="size-3" /> {city.humidity}
          </span>
          <span className="inline-flex items-center gap-1">
            <Wind className="size-3" /> {city.wind}
          </span>
        </div>

        <div className="flex gap-1.5">
          {cities.map((c) => {
            const active = c.id === city.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                className={cn(
                  'flex-1 cursor-pointer rounded-full py-1 text-[11px] font-medium transition-colors',
                  active
                    ? 'bg-[#007AFF] text-white dark:bg-[#0A84FF]'
                    : 'bg-black/[0.05] text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]',
                )}
              >
                {c.name}
              </button>
            )
          })}
        </div>
      </div>
    </GlassCard>
  )
}
