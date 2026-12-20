import { useState } from 'react'
import { GlassStyles, GlassToastProvider, Only3UIProvider } from '@/components'
import { AI4PaperDecomposed } from './ai4paper/AI4PaperDecomposed'
import { ComponentGallery } from './gallery/ComponentGallery'
import { OpticsLab } from './lab/OpticsLab'
import { UpstreamShowcase } from './upstream/UpstreamShowcase'
import { TopSwitcher, type AppTab } from './TopSwitcher'

export function App() {
  const [tab, setTab] = useState<AppTab>('library')

  return (
    <Only3UIProvider defaultTheme="light" defaultEngine="webgl">
      <GlassStyles />
      <GlassToastProvider>
        <div className="flex h-screen w-screen flex-col overflow-hidden bg-[var(--o3-canvas)]">
          <TopSwitcher tab={tab} onTabChange={setTab} />
          <div className="min-h-0 flex-1 overflow-hidden">
            {tab === 'library' ? (
              <ComponentGallery />
            ) : tab === 'upstream' ? (
              <UpstreamShowcase />
            ) : tab === 'workspace' ? (
              <AI4PaperDecomposed />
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
