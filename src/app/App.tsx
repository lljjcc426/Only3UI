import { useState } from 'react'
import { GlassStyles, GlassToastProvider, Only3UIProvider } from '@/components'
import { AI4PaperShell } from './ai4paper/AI4PaperShell'
import { ComponentGallery } from './gallery/ComponentGallery'
import { OpticsLab } from './lab/OpticsLab'
import { TopSwitcher, type AppTab } from './TopSwitcher'

export function App() {
  const [tab, setTab] = useState<AppTab>('workspace')

  return (
    <Only3UIProvider defaultTheme="light" defaultEngine="webgl">
      <GlassStyles />
      <GlassToastProvider>
        <div className="flex h-screen w-screen flex-col overflow-hidden bg-[var(--o3-canvas)]">
          <TopSwitcher tab={tab} onTabChange={setTab} />
          <div className="min-h-0 flex-1 overflow-hidden">
            {tab === 'workspace' ? (
              <div className="h-full w-full p-2.5 pt-1">
                <AI4PaperShell />
              </div>
            ) : tab === 'library' ? (
              <ComponentGallery />
            ) : (
              <OpticsLab />
            )}
          </div>
        </div>
      </GlassToastProvider>
    </Only3UIProvider>
  )
}

export default App
