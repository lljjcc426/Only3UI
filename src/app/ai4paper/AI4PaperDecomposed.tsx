import { useState } from 'react'
import {
  ChevronDown,
  FileText,
  GitBranch,
  Languages,
  Library,
  MessageSquare,
  PanelLeft,
  Settings,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import {
  GlassAccordion,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassChip,
  GlassProgress,
  GlassSegments,
  useGlassToast,
} from '@/components'
import { MOCK_CONVERSATIONS, MOCK_FOLDERS, MOCK_MODELS, MOCK_PAPERS } from '@/data/mockPapers'
import { AI4PaperShell } from './AI4PaperShell'
import { ChatPane } from './ChatPane'
import { ComposerBar } from './ComposerBar'
import { LibrarySheet } from './LibrarySheet'
import { ReaderPane } from './ReaderPane'
import { SettingsSheet } from './SettingsSheet'
import { SidebarRail } from './SidebarRail'
import type { ReaderMode } from './types'

type ModuleId = 'sidebar' | 'chat' | 'composer' | 'reader' | 'library' | 'settings' | 'assembled'

const MODULES: { id: ModuleId; label: string; icon: React.ReactNode; components: string[]; desc: string }[] = [
  {
    id: 'sidebar',
    label: '侧栏与项目树',
    icon: <PanelLeft className="size-3.5" />,
    components: ['GlassCard', 'GlassSearchInput', 'GlassBadge', 'GlassMenu', 'GlassShortcut', 'GlassButton'],
    desc: '独立预览：论文项目分组、置顶/分叉/归档状态、搜索与底部设置入口。',
  },
  {
    id: 'chat',
    label: '对话与思考流',
    icon: <MessageSquare className="size-3.5" />,
    components: ['GlassCard', 'GlassAccordion', 'GlassProgress', 'GlassButtonGroup', 'GlassBadge', 'KaTeX'],
    desc: '独立预览：可折叠处理过程、离线公式渲染、页码引文芯片与分叉/复制操作。',
  },
  {
    id: 'composer',
    label: '浮动输入坞',
    icon: <SlidersHorizontal className="size-3.5" />,
    components: ['GlassCard', 'GlassChip', 'GlassMenu', 'GlassPopover', 'GlassContextRing', 'GlassSearchInput'],
    desc: '独立预览：@会话授权引用、附件卡片、公式引用卡片、模型/推理强度菜单与上下文窗口仪表环。',
  },
  {
    id: 'reader',
    label: '阅读器与引文条',
    icon: <FileText className="size-3.5" />,
    components: ['GlassSegments', 'GlassButtonGroup', 'GlassSlider', 'GlassPopover', 'GlassSvgLens', 'GlassCard'],
    desc: '独立预览：粘性毛玻璃工具栏、PDF/重排/双语/译文切换、双语节点图、符号引文浮条与 SVG 光学放大镜。',
  },
  {
    id: 'library',
    label: '书库与卡片',
    icon: <Library className="size-3.5" />,
    components: ['GlassSegments', 'GlassSearchInput', 'GlassMenu', 'GlassCounter', 'GlassBadge', 'GlassButton'],
    desc: '独立预览：封面/列表视图切换、排序、实时搜索与版本状态徽章。',
  },
  {
    id: 'settings',
    label: '模型设置弹窗',
    icon: <Settings className="size-3.5" />,
    components: ['GlassDialog', 'GlassSwitch', 'GlassInput', 'GlassSegments', 'GlassActionButton', 'GlassBadge'],
    desc: '独立预览：Codex / API 供应商侧栏、跨会话隔离开关、校验输入与液滴连接测试按钮。',
  },
  {
    id: 'assembled',
    label: '完整工作台',
    icon: <Sparkles className="size-3.5" />,
    components: ['SidebarRail', 'ChatPane', 'ComposerBar', 'ReaderPane', 'LibrarySheet', 'SettingsSheet'],
    desc: '组合预览：由上方 6 个独立模块直接拼装而成的完整桌面工作台。',
  },
]

/**
 * AI4PaperDecomposed — previews each UI part of AI4Paper independently using
 * Only3UI primitives, plus the assembled workspace made from those same modules.
 */
export function AI4PaperDecomposed() {
  const { push } = useGlassToast()
  const [moduleId, setModuleId] = useState<ModuleId>('sidebar')
  const [readerMode, setReaderMode] = useState<ReaderMode>('parallel')
  const [readerPage, setReaderPage] = useState(6)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [memoryEnabled, setMemoryEnabled] = useState(false)
  const [effort, setEffort] = useState(MOCK_MODELS[0].defaultEffort)
  const [draft, setDraft] = useState('请对比公式 (3) 中 α 设为 0 和 0.25 时的实验差异。')
  const [webMode, setWebMode] = useState<'auto' | 'on' | 'off'>('auto')
  const [extWin, setExtWin] = useState(false)

  const current = MODULES.find((m) => m.id === moduleId) ?? MODULES[0]
  const uad = MOCK_PAPERS[0]
  const chat = MOCK_CONVERSATIONS[0]

  return (
    <div className="flex h-full flex-col gap-3 px-4 pt-1 pb-3">
      {/* Module selector bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <GlassSegments<ModuleId>
            aria-label="AI4Paper 模块拆分"
            size="sm"
            value={moduleId}
            onValueChange={setModuleId}
            options={MODULES.map((m) => ({
              value: m.id,
              label: m.label,
              icon: m.icon,
            }))}
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-[var(--o3-ink-muted)]">复用组件：</span>
          {current.components.map((c) => (
            <GlassBadge key={c} tone="accent">
              {c}
            </GlassBadge>
          ))}
        </div>
      </div>

      {/* Independent module preview stage */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {moduleId === 'assembled' ? (
          <AI4PaperShell />
        ) : (
          <div className="o3-ambient-canvas flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[var(--o3-hairline)] shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
            <div className="flex h-10 shrink-0 items-center justify-between border-b border-[var(--o3-hairline)] px-4">
              <div className="flex items-center gap-2 text-[12px]">
                <span className="font-semibold text-[var(--o3-ink)]">{current.label}</span>
                <span className="text-[var(--o3-ink-muted)]">· {current.desc}</span>
              </div>
              <GlassBadge tone="neutral">独立组件预览</GlassBadge>
            </div>

            <div className="o3-scroll flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-6">
              {moduleId === 'sidebar' && (
                <div className="h-[620px] max-h-full w-[264px]">
                  <SidebarRail
                    papers={MOCK_PAPERS}
                    folders={MOCK_FOLDERS}
                    conversations={MOCK_CONVERSATIONS}
                    activeChatId="c-uad-eq3"
                    activeShelf={null}
                    hasOpenedPaper
                    codexLoggedIn
                    onSelectChat={(id) => push({ title: `切换会话：${id}`, kind: 'info' })}
                    onNewChat={() => push({ title: '触发新建对话', kind: 'success' })}
                    onSelectShelf={(s) => push({ title: `打开书库视图：${s ?? '对话'}`, kind: 'info' })}
                    onOpenPaper={(p) => push({ title: `打开论文：${p.shortTitle}`, kind: 'info' })}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onCreateFolder={() => push({ title: '新建文件夹', kind: 'success' })}
                    onChatAction={(c, act) => push({ title: `${c.title} → ${act}`, kind: 'info' })}
                  />
                </div>
              )}

              {moduleId === 'chat' && (
                <div className="flex h-[580px] w-full max-w-[780px] flex-col gap-3 overflow-hidden rounded-[22px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)]/70 p-2 backdrop-blur-md">
                  <div className="px-3 pt-2">
                    <GlassAccordion
                      items={[
                        {
                          id: 'trace-demo',
                          title: '思考与工具流（点击展开动效）',
                          subtitle: '3.4 秒 · 缓存命中 72%',
                          icon: <ChevronDown />,
                          content: (
                            <div className="flex flex-col gap-2">
                              <GlassProgress label="论文原文检索完成度" value={100} tone="success" />
                              <div>• 读取 Unified AR-Diffusion 第 6 页公式 (3) 与完整 LaTeX 上下文</div>
                              <div>• 调用 search_paper 命中第 9 页 Table 1 消融结果</div>
                            </div>
                          ),
                        },
                      ]}
                    />
                  </div>
                  <div className="min-h-0 flex-1 overflow-hidden">
                    <ChatPane
                      chat={chat}
                      projectPaper={uad}
                      hasOpenedPaper
                      livePending={null}
                      composerSlot={<div />}
                      onShowReader={() => {}}
                      onNewChat={() => {}}
                      onPickSuggestion={() => {}}
                      onCitationClick={(p) => push({ title: `跳转至第 ${p} 页`, kind: 'info' })}
                      onJumpQuote={(q) => push({ title: `定位引用：${q.paperTitle}`, kind: 'info' })}
                      onCopyAnswer={() => push({ title: '已复制回答', kind: 'success' })}
                      onFork={() => push({ title: '已创建分叉', kind: 'success' })}
                      onArchive={() => push({ title: '已归档会话', kind: 'info' })}
                      onOpenLibrary={() => setModuleId('library')}
                    />
                  </div>
                </div>
              )}

              {moduleId === 'composer' && (
                <div className="flex w-full max-w-[760px] flex-col gap-4">
                  <ComposerBar
                    draft={draft}
                    onDraftChange={setDraft}
                    attachments={[uad, MOCK_PAPERS[1]]}
                    allPapers={MOCK_PAPERS}
                    quotes={[
                      {
                        id: 'q-prev',
                        paperId: uad.id,
                        paperTitle: uad.shortTitle,
                        page: 6,
                        equationNumber: '3',
                        equationLatex: '\\mathcal{L} = \\mathcal{L}_{\\mathrm{MTP}} + \\alpha \\, \\mathcal{L}_{\\mathrm{NTP}}',
                        selectedSymbol: 'α',
                        text: 'α',
                      },
                    ]}
                    relatedChats={[MOCK_CONVERSATIONS[2]]}
                    allChats={MOCK_CONVERSATIONS}
                    currentChatId="c-uad-eq3"
                    selectedModel={MOCK_MODELS[0]}
                    allModels={MOCK_MODELS}
                    effort={effort}
                    onSelectModel={() => {}}
                    onSelectEffort={setEffort}
                    webMode={webMode}
                    onCycleWebMode={() => setWebMode((m) => (m === 'auto' ? 'on' : m === 'on' ? 'off' : 'auto'))}
                    usedTokens={42180}
                    usingExtendedWindow={extWin}
                    onToggleExtendedWindow={setExtWin}
                    omittedTurns={4}
                    sending={false}
                    onSend={() => push({ title: '演示发送触发', description: draft.slice(0, 40), kind: 'success' })}
                    onStop={() => {}}
                    onRemoveAttachment={() => {}}
                    onAttachPaper={() => {}}
                    onOpenPaper={() => {}}
                    onRemoveQuote={() => {}}
                    onAddRelatedChat={() => {}}
                    onRemoveRelatedChat={() => {}}
                    onOpenLibrary={() => setModuleId('library')}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onDropEquation={() => {}}
                  />
                  <div className="flex flex-wrap justify-center gap-2">
                    <GlassChip tone="accent" icon={<GitBranch />}>
                      支持拖入公式与单个符号
                    </GlassChip>
                    <GlassChip tone="teal" icon={<Languages />}>
                      点击左下角切换自动/联网/离线
                    </GlassChip>
                  </div>
                </div>
              )}

              {moduleId === 'reader' && (
                <div className="h-[600px] w-full max-w-[820px]">
                  <ReaderPane
                    paper={uad}
                    mode={readerMode}
                    onModeChange={setReaderMode}
                    page={readerPage}
                    onPageChange={setReaderPage}
                    onClose={() => push({ title: '收起阅读器（独立预览）', kind: 'info' })}
                    onToggleStar={() => push({ title: '切换星标', kind: 'info' })}
                    onAddQuote={(q) => push({ title: '已生成引文卡片', description: `${q.paperTitle} 第 ${q.page} 页`, kind: 'success' })}
                    onAttachPaper={() => push({ title: '已附加到对话', kind: 'success' })}
                    onNotify={(t, d) => push({ title: t, description: d, kind: 'info' })}
                  />
                </div>
              )}

              {moduleId === 'library' && (
                <div className="h-[600px] w-full max-w-[1040px] overflow-hidden rounded-[20px] border border-[var(--o3-hairline)] shadow-sm">
                  <LibrarySheet
                    shelf="all"
                    papers={MOCK_PAPERS}
                    folders={MOCK_FOLDERS}
                    onBack={() => setModuleId('assembled')}
                    onOpenEdition={(p, m) => push({ title: `${p.shortTitle} → ${m}`, kind: 'info' })}
                    onToggleStar={() => push({ title: '切换星标', kind: 'info' })}
                    onAttachPaper={(id) => push({ title: `已附加 ${id}`, kind: 'success' })}
                    onImportDemo={() => push({ title: '导入 PDF（演示）', kind: 'info' })}
                  />
                </div>
              )}

              {moduleId === 'settings' && (
                <GlassCard preset="card" radius={24} blur={10} className="flex max-w-[460px] flex-col items-center gap-4 p-8 text-center">
                  <Settings className="size-10 text-[var(--o3-accent)]" />
                  <div>
                    <h3 className="m-0 text-[18px] font-semibold text-[var(--o3-ink)]">模型设置弹窗预览</h3>
                    <p className="mt-1.5 mb-0 text-[13px] leading-[1.6] text-[var(--o3-ink-muted)]">
                      弹窗直接复用 GlassDialog、GlassSwitch、GlassInput、GlassSegments 与 GlassActionButton 液滴测试按钮。
                    </p>
                  </div>
                  <GlassButton variant="prominent" onClick={() => setSettingsOpen(true)}>
                    打开模型设置弹窗
                  </GlassButton>
                </GlassCard>
              )}
            </div>
          </div>
        )}
      </div>

      <SettingsSheet
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        memoryEnabled={memoryEnabled}
        onMemoryChange={setMemoryEnabled}
        selectedModel={MOCK_MODELS[0]}
        effort={effort}
        onEffortChange={setEffort}
        onSaveNotice={() => push({ title: '已保存设置（UI 演示）', kind: 'success' })}
      />
    </div>
  )
}
