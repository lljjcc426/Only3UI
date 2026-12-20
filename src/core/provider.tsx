import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { setGlassTempo, type GlassTempo } from './engine'

export type Only3Theme = 'light' | 'dark' | 'system'
export type Only3EngineMode = 'webgl' | 'svg' | 'material'

export interface Only3ContextValue {
  theme: Only3Theme
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: Only3Theme) => void
  engine: Only3EngineMode
  setEngine: (engine: Only3EngineMode) => void
  webglSupported: boolean
  reducedTransparency: boolean
  setReducedTransparency: (value: boolean) => void
  reducedMotion: boolean
  setReducedMotion: (value: boolean) => void
  tempo: GlassTempo
  setTempo: (tempo: GlassTempo) => void
}

const Only3Context = createContext<Only3ContextValue | null>(null)

function detectWebGL2(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

export function Only3UIProvider({
  children,
  defaultTheme = 'light',
  defaultEngine = 'webgl',
}: {
  children: ReactNode
  defaultTheme?: Only3Theme
  defaultEngine?: Only3EngineMode
}) {
  const [theme, setTheme] = useState<Only3Theme>(() => {
    try {
      const saved = localStorage.getItem('only3ui-theme')
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved
    } catch {}
    return defaultTheme
  })
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )
  const [webglSupported] = useState(detectWebGL2)
  const [engine, setEngine] = useState<Only3EngineMode>(defaultEngine)
  const [reducedTransparency, setReducedTransparency] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-transparency: reduce)').matches : false,
  )
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  )
  const [tempo, setTempoState] = useState<GlassTempo>('default')

  const resolvedTheme: 'light' | 'dark' = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme

  useEffect(() => {
    const mqDark = window.matchMedia('(prefers-color-scheme: dark)')
    const mqTrans = window.matchMedia('(prefers-reduced-transparency: reduce)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onDark = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    const onTrans = (e: MediaQueryListEvent) => setReducedTransparency(e.matches)
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mqDark.addEventListener('change', onDark)
    mqTrans.addEventListener('change', onTrans)
    mqMotion.addEventListener('change', onMotion)
    return () => {
      mqDark.removeEventListener('change', onDark)
      mqTrans.removeEventListener('change', onTrans)
      mqMotion.removeEventListener('change', onMotion)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
    root.dataset.theme = resolvedTheme
    root.style.colorScheme = resolvedTheme
    try {
      localStorage.setItem('only3ui-theme', theme)
    } catch {}
  }, [theme, resolvedTheme])

  useEffect(() => {
    document.documentElement.dataset.reducedTransparency = String(reducedTransparency)
  }, [reducedTransparency])

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion)
  }, [reducedMotion])

  const setTempo = (next: GlassTempo) => {
    setTempoState(next)
    setGlassTempo(next)
  }

  const effectiveEngine: Only3EngineMode = !webglSupported && engine === 'webgl' ? 'svg' : engine

  const value = useMemo<Only3ContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      engine: effectiveEngine,
      setEngine,
      webglSupported,
      reducedTransparency,
      setReducedTransparency,
      reducedMotion,
      setReducedMotion,
      tempo,
      setTempo,
    }),
    [theme, resolvedTheme, effectiveEngine, webglSupported, reducedTransparency, reducedMotion, tempo],
  )

  return <Only3Context.Provider value={value}>{children}</Only3Context.Provider>
}

export function useOnly3UI(): Only3ContextValue {
  const ctx = useContext(Only3Context)
  if (!ctx) {
    throw new Error('useOnly3UI must be used inside <Only3UIProvider>')
  }
  return ctx
}
