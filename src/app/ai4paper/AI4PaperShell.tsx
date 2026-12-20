import { useEffect, useRef, useState } from 'react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { GlassButton, useGlassToast } from '@/components'
import { MOCK_CONVERSATIONS, MOCK_FOLDERS, MOCK_MODELS, MOCK_PAPERS } from '@/data/mockPapers'
import { ChatPane } from './ChatPane'
import { ComposerBar } from './ComposerBar'
import { LibrarySheet } from './LibrarySheet'
import { ReaderPane } from './ReaderPane'
import { SettingsSheet } from './SettingsSheet'
import { SidebarRail } from './SidebarRail'
import type { ConversationItem, Folder, PaperItem, QuoteItem, ReaderMode, ShelfView } from './types'
import { cn } from '@/lib/cn'

/**
 * AI4PaperShell — Complete redesigned macOS-native desktop workspace prototype
 * showcasing Only3UI Liquid Glass components in a realistic paper-reading workflow.
 */
export function AI4PaperShell() {
  const { push } = useGlassToast()
  const [papers, setPapers] = useState<PaperItem[]>(MOCK_PAPERS)
  const [folders, setFolders] = useState<Folder[]>(MOCK_FOLDERS)
  const [conversations, setConversations] = useState<ConversationItem[]>(MOCK_CONVERSATIONS)
  const [activeChatId, setActiveChatId] = useState<string>('c-uad-eq3')
  const [openedPaperId, setOpenedPaperId] = useState<string | null>('paper-uad')
  const [readerMode, setReaderMode] = useState<ReaderMode>('parallel')
  const [readerPage, setReaderPage] = useState<number>(6)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [shelf, setShelf] = useState<ShelfView | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [memoryEnabled, setMemoryEnabled] = useState(false)
  const [modelId, setModelId] = useState(MOCK_MODELS[0].id)
  const [effort, setEffort] = useState(MOCK_MODELS[0].defaultEffort)
  const [webMode, setWebMode] = useState<'auto' | 'on' | 'off'>('auto')
  const [usingExtendedWindow, setUsingExtendedWindow] = useState(false)
  const [chatRatio, setChatRatio] = useState(0.45)
  const [livePending, setLivePending] = useState<{ status: string; elapsed: number; steps: string[]; partial: string } | null>(null)
  const streamTimerRef = useRef<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const draggingSplit = useRef(false)

  const activeChat = conversations.find((c) => c.id === activeChatId) ?? conversations[0]
  const openedPaper = openedPaperId ? papers.find((p) => p.id === openedPaperId) ?? null : null
  const projectPaper = activeChat.projectId ? papers.find((p) => p.id === activeChat.projectId) ?? null : null
  const selectedModel = MOCK_MODELS.find((m) => m.id === modelId) ?? MOCK_MODELS[0]
  const attachments = activeChat.attachmentIds
    .map((id) => papers.find((p) => p.id === id))
    .filter((p): p is PaperItem => Boolean(p))
  const relatedChats = activeChat.relatedChatIds
    .map((id) => conversations.find((c) => c.id === id))
    .filter((c): c is ConversationItem => Boolean(c))

  const lastActivity = [...activeChat.messages].reverse().find((m) => m.activity)?.activity
  const usedTokens = lastActivity?.inputTokens ?? 0

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current)
    }
  }, [])

  const updateChat = (id: string, fn: (c: ConversationItem) => ConversationItem) => {
    setConversations((prev) => prev.map((c) => (c.id === id ? fn(c) : c)))
  }

  const handleNewChat = (projectId?: string | null) => {
    const id = `c-${Date.now()}`
    const targetProject = projectId ?? null
    const fresh: ConversationItem = {
      id,
      projectId: targetProject,
      title: '新对话',
      updatedAt: '刚刚',
      draft: '',
      attachmentIds: targetProject ? [targetProject] : [],
      quotes: [],
      relatedChatIds: [],
      messages: [],
    }
    setConversations((prev) => [fresh, ...prev])
    setActiveChatId(id)
    setShelf(null)
    if (targetProject) setOpenedPaperId(targetProject)
  }

  const handleAddQuote = (quote: QuoteItem) => {
    updateChat(activeChat.id, (c) => ({
      ...c,
      quotes: [...c.quotes, quote],
      projectId: c.projectId ?? quote.paperId,
    }))
    push({ title: '已引用到对话', description: `${quote.paperTitle} · 第 ${quote.page} 页`, kind: 'success' })
  }

  const handleDropEquation = (payload: string) => {
    try {
      const parsed = JSON.parse(payload) as QuoteItem
      handleAddQuote(parsed)
    } catch {
      // ignore invalid drag data
    }
  }

  const handleSend = () => {
    if (livePending) return
    const text = activeChat.draft.trim() || (activeChat.quotes.length > 0 ? '请解释我选中的内容。' : '请总结这篇论文的核心贡献。')
    const userMsg = {
      id: `m-${Date.now()}`,
      role: 'user' as const,
      timestamp: '刚刚',
      text,
      papers: attachments.map((p) => ({ id: p.id, title: p.shortTitle, page: readerPage, excerpt: true })),
      quotes: activeChat.quotes,
      relatedChatIds: activeChat.relatedChatIds,
    }
    const targetId = activeChat.id
    updateChat(targetId, (c) => ({
      ...c,
      title: c.messages.length === 0 ? text.slice(0, 18) : c.title,
      draft: '',
      quotes: [],
      relatedChatIds: [],
      messages: [...c.messages, userMsg],
    }))

    const steps = [
      `读取 ${attachments[0]?.shortTitle ?? '论文'} 第 ${readerPage} 页上下文与引用卡片`,
      webMode === 'off' ? '已按本轮设置保持离线检索' : '调用 search_paper 定位相关消融实验与公式编号',
      '核对符号、正负号与页码来源',
    ]
    const fullAnswer = `这是 **Only3UI 前端演示回复**（未调用外部模型）。\n\n已收到你的引用与问题：**“${text.slice(0, 48)}”**。\n\n在真实 macOS AI4Paper 中，这里会流式排版来自 Codex CLI 或供应商 API 的回答，并支持行内公式 \\(\\mathcal{L} = \\mathcal{L}_{\\mathrm{MTP}} + \\alpha\\mathcal{L}_{\\mathrm{NTP}}\\) 与点击页码跳回原文 [P1 第${readerPage}页]。`
    let tick = 0
    setLivePending({ status: '正在检索论文原文与公式…', elapsed: 0.1, steps: [steps[0]], partial: '' })

    streamTimerRef.current = window.setInterval(() => {
      tick += 1
      if (tick <= 6) {
        setLivePending({
          status: tick < 4 ? '正在定位依据页码…' : '正在组织回答…',
          elapsed: Number((tick * 0.35).toFixed(1)),
          steps: steps.slice(0, Math.min(steps.length, Math.ceil(tick / 2))),
          partial: tick >= 4 ? fullAnswer.slice(0, Math.round(fullAnswer.length * ((tick - 3) / 6))) : '',
        })
      } else {
        if (streamTimerRef.current) window.clearInterval(streamTimerRef.current)
        streamTimerRef.current = null
        setLivePending(null)
        updateChat(targetId, (c) => ({
          ...c,
          messages: [
            ...c.messages,
            {
              id: `ma-${Date.now()}`,
              role: 'assistant',
              model: `${selectedModel.name}`,
              timestamp: '刚刚',
              text: fullAnswer,
              papers: attachments.map((p) => ({ id: p.id, title: p.shortTitle, page: readerPage })),
              activity: {
                seconds: 2.2,
                firstTextMs: 840,
                steps,
                inputTokens: Math.max(usedTokens + 1840, 12800),
                cachedTokens: 9600,
                outputTokens: 164,
                capacityTokens: selectedModel.baseWindow,
              },
            },
          ],
        }))
      }
    }, 350)
  }

  const handleStop = () => {
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current)
      streamTimerRef.current = null
    }
    setLivePending(null)
    push({ title: '已停止生成', kind: 'warning' })
  }

  const handleChatAction = (chat: ConversationItem, action: 'archive' | 'pin' | 'unread' | 'fork' | 'rename' | 'delete' | 'cite') => {
    if (action === 'archive') {
      updateChat(chat.id, (c) => ({ ...c, archived: !c.archived }))
      push({ title: chat.archived ? '已取消归档' : '已归档会话', description: '记录与上下文保留，默认隔离不串入新会话', kind: 'info' })
    } else if (action === 'pin') {
      updateChat(chat.id, (c) => ({ ...c, pinned: !c.pinned }))
    } else if (action === 'unread') {
      updateChat(chat.id, (c) => ({ ...c, unread: !c.unread }))
    } else if (action === 'fork') {
      const id = `c-fork-${Date.now()}`
      setConversations((prev) => [{ ...chat, id, title: `${chat.title}（分叉）`, branchedFrom: chat.id, draft: '', updatedAt: '刚刚' }, ...prev])
      setActiveChatId(id)
      push({ title: '已创建分叉会话', description: '原会话与未发草稿保留不变', kind: 'success' })
    } else if (action === 'cite') {
      updateChat(activeChat.id, (c) => ({
        ...c,
        relatedChatIds: c.relatedChatIds.includes(chat.id) ? c.relatedChatIds : [...c.relatedChatIds, chat.id],
      }))
      push({ title: `已引用 @${chat.title}`, description: '仅本轮允许模型读取', kind: 'info' })
    } else if (action === 'rename') {
      push({ title: '重命名（演示）', description: `当前标题：${chat.title}`, kind: 'info' })
    } else if (action === 'delete') {
      if (conversations.length <= 1) return
      const next = conversations.filter((c) => c.id !== chat.id)
      setConversations(next)
      if (activeChatId === chat.id) setActiveChatId(next[0].id)
      push({ title: '已删除对话', description: '论文、译文与已有分叉保留', kind: 'info' })
    }
  }

  return (
    <div className="o3-ambient-canvas relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-black/[0.11] shadow-[0_24px_70px_rgba(15,23,42,0.16)] dark:border-white/[0.14] dark:shadow-[0_28px_80px_rgba(0,0,0,0.62)]">

      {/* Unified macOS window chrome strip */}
      <div className="relative z-10 flex h-[34px] shrink-0 items-center justify-between px-3.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-[7px]">
            <span className="size-[11px] rounded-full bg-[#FF5F57] shadow-inner" />
            <span className="size-[11px] rounded-full bg-[#FEBC2E] shadow-inner" />
            <span className="size-[11px] rounded-full bg-[#28C840] shadow-inner" />
          </div>
          <GlassButton
            variant="ghost"
            size="icon-sm"
            optical={false}
            aria-label={sidebarOpen ? '收起侧栏' : '显示侧栏'}
            title={sidebarOpen ? '收起侧栏  ⌘\\' : '显示侧栏  ⌘\\'}
            onClick={() => setSidebarOpen((v) => !v)}
            className="ml-2"
          >
            {sidebarOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
          </GlassButton>
        </div>
        <span className="text-[11px] font-medium text-[var(--o3-ink-muted)]">
          AI4Paper · Only3UI Liquid Glass Desktop Redesign
        </span>
        <span className="w-[74px]" />
      </div>

      {/* Main workspace panes */}
      <div className="relative z-10 flex min-h-0 flex-1 gap-2 px-2 pb-2">
        {sidebarOpen && (
          <aside className="h-full w-[256px] shrink-0">
            <SidebarRail
              papers={papers}
              folders={folders}
              conversations={conversations}
              activeChatId={activeChat.id}
              activeShelf={shelf}
              hasOpenedPaper={Boolean(openedPaper)}
              codexLoggedIn
              onSelectChat={(id) => {
                setActiveChatId(id)
                setShelf(null)
                updateChat(id, (c) => ({ ...c, unread: false }))
              }}
              onNewChat={handleNewChat}
              onSelectShelf={setShelf}
              onOpenPaper={(paper) => {
                setOpenedPaperId(paper.id)
                setReaderPage(paper.lastPage)
                setShelf(null)
              }}
              onOpenSettings={() => setSettingsOpen(true)}
              onCreateFolder={() => {
                const name = `专题 ${folders.length + 1}`
                setFolders((prev) => [...prev, { id: `f-${Date.now()}`, name }])
                push({ title: `已创建文件夹「${name}」`, kind: 'success' })
              }}
              onChatAction={handleChatAction}
            />
          </aside>
        )}

        <main
          ref={containerRef}
          className="relative flex min-w-0 flex-1 overflow-hidden"
          onPointerMove={(e) => {
            if (!draggingSplit.current || !containerRef.current) return
            const rect = containerRef.current.getBoundingClientRect()
            const next = (e.clientX - rect.left) / rect.width
            setChatRatio(Math.max(0.32, Math.min(0.62, next)))
          }}
          onPointerUp={() => {
            draggingSplit.current = false
          }}
        >
          {shelf !== null ? (
            <div className="h-full w-full overflow-hidden rounded-[20px] border border-[var(--o3-hairline)] shadow-sm">
              <LibrarySheet
                shelf={shelf}
                papers={papers}
                folders={folders}
                onBack={() => setShelf(null)}
                onOpenEdition={(paper, mode) => {
                  setOpenedPaperId(paper.id)
                  setReaderMode(mode)
                  setReaderPage(paper.lastPage)
                  setShelf(null)
                }}
                onToggleStar={(paperId) =>
                  setPapers((prev) => prev.map((p) => (p.id === paperId ? { ...p, starred: !p.starred } : p)))
                }
                onAttachPaper={(paperId) => {
                  updateChat(activeChat.id, (c) => ({
                    ...c,
                    attachmentIds: c.attachmentIds.includes(paperId) ? c.attachmentIds : [...c.attachmentIds, paperId],
                  }))
                  setShelf(null)
                  push({ title: '已添加到当前对话', kind: 'success' })
                }}
                onImportDemo={() => push({ title: '演示模式', description: '请在原生 macOS AI4Paper 中使用 ⌘O 导入真实 PDF', kind: 'info' })}
              />
            </div>
          ) : (
            <div className="flex h-full w-full gap-0">
              <div
                className="flex h-full min-w-[300px] flex-col"
                style={{ width: openedPaper ? `${chatRatio * 100}%` : '100%' }}
              >
                <ChatPane
                  chat={activeChat}
                  projectPaper={projectPaper}
                  hasOpenedPaper={Boolean(openedPaper)}
                  livePending={livePending}
                  onShowReader={() => projectPaper && setOpenedPaperId(projectPaper.id)}
                  onNewChat={() => handleNewChat(projectPaper?.id)}
                  onPickSuggestion={(prompt) => updateChat(activeChat.id, (c) => ({ ...c, draft: prompt }))}
                  onCitationClick={(page, paperIdx) => {
                    const targetRef = paperIdx ? attachments[paperIdx - 1] : openedPaper ?? attachments[0]
                    if (targetRef) {
                      setOpenedPaperId(targetRef.id)
                      setReaderPage(page)
                      push({ title: `已跳转至 ${targetRef.shortTitle} 第 ${page} 页`, kind: 'info' })
                    }
                  }}
                  onJumpQuote={(q) => {
                    setOpenedPaperId(q.paperId)
                    setReaderPage(q.page)
                    setReaderMode('parallel')
                  }}
                  onCopyAnswer={(text) => {
                    navigator.clipboard?.writeText(text).catch(() => {})
                    push({ title: '已复制回答（含原始 LaTeX）', kind: 'success' })
                  }}
                  onFork={() => handleChatAction(activeChat, 'fork')}
                  onArchive={() => handleChatAction(activeChat, 'archive')}
                  onOpenLibrary={() => setShelf('all')}
                  composerSlot={
                    <ComposerBar
                      draft={activeChat.draft}
                      onDraftChange={(v) => updateChat(activeChat.id, (c) => ({ ...c, draft: v }))}
                      attachments={attachments}
                      allPapers={papers}
                      quotes={activeChat.quotes}
                      relatedChats={relatedChats}
                      allChats={conversations}
                      currentChatId={activeChat.id}
                      selectedModel={selectedModel}
                      allModels={MOCK_MODELS}
                      effort={effort}
                      onSelectModel={(id) => {
                        setModelId(id)
                        const m = MOCK_MODELS.find((x) => x.id === id)
                        if (m) setEffort(m.defaultEffort)
                      }}
                      onSelectEffort={setEffort}
                      webMode={webMode}
                      onCycleWebMode={() => setWebMode((m) => (m === 'auto' ? 'on' : m === 'on' ? 'off' : 'auto'))}
                      usedTokens={usedTokens}
                      usingExtendedWindow={usingExtendedWindow}
                      onToggleExtendedWindow={setUsingExtendedWindow}
                      omittedTurns={lastActivity?.omittedTurns ?? 0}
                      sending={Boolean(livePending)}
                      onSend={handleSend}
                      onStop={handleStop}
                      onRemoveAttachment={(pid) =>
                        updateChat(activeChat.id, (c) => ({ ...c, attachmentIds: c.attachmentIds.filter((x) => x !== pid) }))
                      }
                      onAttachPaper={(pid) => {
                        updateChat(activeChat.id, (c) => ({
                          ...c,
                          attachmentIds: c.attachmentIds.includes(pid) ? c.attachmentIds : [...c.attachmentIds, pid],
                          projectId: c.projectId ?? pid,
                        }))
                        setOpenedPaperId(pid)
                      }}
                      onOpenPaper={(paper) => {
                        setOpenedPaperId(paper.id)
                        setReaderPage(paper.lastPage)
                      }}
                      onRemoveQuote={(qid) =>
                        updateChat(activeChat.id, (c) => ({ ...c, quotes: c.quotes.filter((x) => x.id !== qid) }))
                      }
                      onAddRelatedChat={(cid) =>
                        updateChat(activeChat.id, (c) => ({
                          ...c,
                          relatedChatIds: c.relatedChatIds.includes(cid) ? c.relatedChatIds : [...c.relatedChatIds, cid],
                        }))
                      }
                      onRemoveRelatedChat={(cid) =>
                        updateChat(activeChat.id, (c) => ({ ...c, relatedChatIds: c.relatedChatIds.filter((x) => x !== cid) }))
                      }
                      onOpenLibrary={() => setShelf('all')}
                      onOpenSettings={() => setSettingsOpen(true)}
                      onDropEquation={handleDropEquation}
                    />
                  }
                />
              </div>

              {openedPaper && (
                <>
                  {/* Split Divider */}
                  <div
                    role="separator"
                    aria-orientation="vertical"
                    onPointerDown={() => {
                      draggingSplit.current = true
                    }}
                    className="group flex w-2.5 shrink-0 cursor-col-resize items-center justify-center"
                  >
                    <span className={cn('h-11 w-[3px] rounded-full bg-transparent transition-colors group-hover:bg-[var(--o3-accent)]/70')} />
                  </div>
                  <div className="h-full min-w-[360px] flex-1">
                    <ReaderPane
                      paper={openedPaper}
                      mode={readerMode}
                      onModeChange={setReaderMode}
                      page={readerPage}
                      onPageChange={setReaderPage}
                      onClose={() => setOpenedPaperId(null)}
                      onToggleStar={() =>
                        setPapers((prev) =>
                          prev.map((p) => (p.id === openedPaper.id ? { ...p, starred: !p.starred } : p)),
                        )
                      }
                      onAddQuote={handleAddQuote}
                      onAttachPaper={() => {
                        updateChat(activeChat.id, (c) => ({
                          ...c,
                          attachmentIds: c.attachmentIds.includes(openedPaper.id)
                            ? c.attachmentIds
                            : [...c.attachmentIds, openedPaper.id],
                        }))
                        push({ title: '已附加到当前对话', kind: 'success' })
                      }}
                      onNotify={(title, desc) => push({ title, description: desc, kind: 'info' })}
                    />
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>

      <SettingsSheet
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        memoryEnabled={memoryEnabled}
        onMemoryChange={setMemoryEnabled}
        selectedModel={selectedModel}
        effort={effort}
        onEffortChange={setEffort}
        onSaveNotice={() => push({ title: '已保存设置（UI 演示）', kind: 'success' })}
      />
    </div>
  )
}
