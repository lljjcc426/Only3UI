import { useState } from 'react'
import { Check, KeyRound, SlidersHorizontal, UserCircle2, X } from 'lucide-react'
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassDialog,
  GlassInput,
  GlassSegments,
  GlassSwitch,
  Only3Mark,
} from '@/components'
import { EFFORT_LABELS } from '@/data/mockPapers'
import type { ModelOption, ProviderKey } from './types'
import { cn } from '@/lib/cn'

const PROVIDERS: { key: ProviderKey; label: string; endpoint: string }[] = [
  { key: 'chatGPT', label: 'ChatGPT 订阅', endpoint: '本机 Codex CLI' },
  { key: 'openai', label: 'OpenAI', endpoint: 'https://api.openai.com/v1' },
  { key: 'deepseek', label: 'DeepSeek', endpoint: 'https://api.deepseek.com/v1' },
  { key: 'gemini', label: 'Gemini', endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai' },
  { key: 'anthropic', label: 'Anthropic', endpoint: 'https://api.anthropic.com/v1' },
  { key: 'openrouter', label: 'OpenRouter', endpoint: 'https://openrouter.ai/api/v1' },
  { key: 'custom', label: '自定义 API', endpoint: 'http://localhost:11434/v1' },
]

export interface SettingsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  memoryEnabled: boolean
  onMemoryChange: (enabled: boolean) => void
  selectedModel: ModelOption
  effort: ModelOption['defaultEffort']
  onEffortChange: (e: ModelOption['defaultEffort']) => void
  onSaveNotice: () => void
}

export function SettingsSheet({
  open,
  onOpenChange,
  memoryEnabled,
  onMemoryChange,
  selectedModel,
  effort,
  onEffortChange,
  onSaveNotice,
}: SettingsSheetProps) {
  const [section, setSection] = useState<ProviderKey | 'tools'>('chatGPT')
  const [baseUrl, setBaseUrl] = useState('https://api.openai.com/v1')
  const [modelId, setModelId] = useState('gpt-5.4')
  const [apiKey, setApiKey] = useState('')
  const [mcpEndpoint, setMcpEndpoint] = useState('http://127.0.0.1:4496/mcp')
  const [proxyPort, setProxyPort] = useState('')

  const activeProvider = PROVIDERS.find((p) => p.key === section)

  return (
    <GlassDialog open={open} onOpenChange={onOpenChange} width={670} ariaLabel="模型与工具设置">
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex h-[58px] items-center gap-2.5 border-b border-[var(--o3-hairline)] px-5">
          <Only3Mark size={24} />
          <span className="text-[15.5px] font-semibold text-[var(--o3-ink)]">模型设置</span>
          <GlassBadge tone="neutral" className="ml-1">
            仅 UI 演示
          </GlassBadge>
          <GlassButton
            variant="ghost"
            size="icon-sm"
            optical={false}
            aria-label="关闭"
            onClick={() => onOpenChange(false)}
            className="ml-auto"
          >
            <X />
          </GlassButton>
        </div>

        {/* Body */}
        <div className="flex min-h-[304px]">
          {/* Provider sidebar */}
          <nav className="flex w-[188px] shrink-0 flex-col gap-0.5 border-r border-[var(--o3-hairline)] bg-black/[0.025] p-3 dark:bg-white/[0.02]">
            {PROVIDERS.map((p) => {
              const active = section === p.key
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => {
                    setSection(p.key)
                    if (p.key !== 'chatGPT') setBaseUrl(p.endpoint)
                  }}
                  className={cn(
                    'flex h-[32px] cursor-pointer items-center gap-2 rounded-full px-3 text-left text-[12.5px] transition-colors',
                    active
                      ? 'bg-[var(--o3-accent-soft)] font-semibold text-[var(--o3-accent)]'
                      : 'text-[var(--o3-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.07]',
                  )}
                >
                  {p.key === 'chatGPT' ? <UserCircle2 className="size-3.5" /> : <KeyRound className="size-3.5" />}
                  <span className="flex-1 truncate">{p.label}</span>
                  {p.key === 'chatGPT' && <Check className="size-3.5 text-emerald-500" />}
                </button>
              )
            })}
            <div className="mt-auto">
              <div className="my-2 h-px bg-[var(--o3-hairline)]" />
              <button
                type="button"
                onClick={() => setSection('tools')}
                className={cn(
                  'flex h-[32px] w-full cursor-pointer items-center gap-2 rounded-full px-3 text-left text-[12.5px] transition-colors',
                  section === 'tools'
                    ? 'bg-[var(--o3-accent-soft)] font-semibold text-[var(--o3-accent)]'
                    : 'text-[var(--o3-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.07]',
                )}
              >
                <SlidersHorizontal className="size-3.5" />
                <span>工具与记忆</span>
              </button>
            </div>
          </nav>

          {/* Right detail panel */}
          <div className="flex flex-1 flex-col gap-4 p-5 text-[12.5px]">
            {section === 'tools' ? (
              <>
                <h3 className="m-0 text-[16px] font-semibold text-[var(--o3-ink)]">工具与记忆</h3>
                <div className="flex items-start justify-between gap-4 rounded-[16px] border border-[var(--o3-hairline)] bg-black/[0.025] p-3.5 dark:bg-white/[0.04]">
                  <div>
                    <div className="text-[13px] font-semibold text-[var(--o3-ink)]">跨会话记忆</div>
                    <p className="mt-1 mb-0 text-[11.5px] leading-[1.55] text-[var(--o3-ink-muted)]">
                      关闭时，仅本轮用 @ 指定或明确提及且唯一匹配标题的会话可读。开启后，模型可按需检索其他会话（包括已归档记录与引文）。
                    </p>
                  </div>
                  <GlassSwitch checked={memoryEnabled} onCheckedChange={onMemoryChange} label="" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-medium text-[var(--o3-ink)]">网页检索服务 · 可选</label>
                  <GlassInput
                    optical={false}
                    pill={false}
                    value={mcpEndpoint}
                    onChange={(e) => setMcpEndpoint(e.target.value)}
                    onClear={() => setMcpEndpoint('')}
                    placeholder="http://127.0.0.1:4496/mcp"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-medium text-[var(--o3-ink)]">Crossref 本机 HTTP 代理端口 · 可选</label>
                  <GlassInput
                    optical={false}
                    pill={false}
                    value={proxyPort}
                    onChange={(e) => setProxyPort(e.target.value)}
                    onClear={() => setProxyPort('')}
                    placeholder="留空跟随系统，仅用于文献检索"
                    error={proxyPort && !(Number(proxyPort) >= 1 && Number(proxyPort) <= 65535) ? '请输入 1–65535 之间的端口号' : undefined}
                  />
                </div>
              </>
            ) : section === 'chatGPT' ? (
              <>
                <h3 className="m-0 text-[16px] font-semibold text-[var(--o3-ink)]">使用 ChatGPT 订阅</h3>
                <p className="m-0 leading-[1.55] text-[var(--o3-ink-muted)]">
                  通过本机 Codex CLI 使用 ChatGPT 的 Codex 额度。登录在浏览器完成，AI4Paper 不读取账号令牌。
                </p>
                <div className="flex items-center gap-2.5 rounded-[14px] border border-[var(--o3-hairline)] bg-black/[0.025] px-3.5 py-2.5 dark:bg-white/[0.04]">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="font-medium text-[var(--o3-ink)]">演示状态：已连接（未真实调用）</span>
                  <GlassBadge tone="success" className="ml-auto">
                    Codex CLI
                  </GlassBadge>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium text-[var(--o3-ink)]">默认推理强度</span>
                  <GlassSegments
                    aria-label="默认推理强度"
                    value={effort}
                    onValueChange={onEffortChange}
                    options={selectedModel.efforts.map((lv) => ({ value: lv, label: EFFORT_LABELS[lv] }))}
                  />
                </div>
              </>
            ) : (
              <>
                <h3 className="m-0 text-[16px] font-semibold text-[var(--o3-ink)]">
                  {activeProvider?.key === 'anthropic' ? 'Anthropic Messages' : `${activeProvider?.label} · OpenAI 兼容接口`}
                </h3>
                <div className="flex flex-col gap-1.5">
                  <label className="font-medium text-[var(--o3-ink)]">服务地址</label>
                  <GlassInput optical={false} pill={false} value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} onClear={() => setBaseUrl('')} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-medium text-[var(--o3-ink)]">模型 ID</label>
                  <GlassInput optical={false} pill={false} value={modelId} onChange={(e) => setModelId(e.target.value)} onClear={() => setModelId('')} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-medium text-[var(--o3-ink)]">API Key</label>
                  <GlassInput
                    optical={false}
                    pill={false}
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    onClear={() => setApiKey('')}
                    placeholder={section === 'custom' ? '本机服务可留空' : '仅保存在 macOS 钥匙串（此页不保存真实密钥）'}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex h-[58px] items-center gap-2.5 border-t border-[var(--o3-hairline)] px-5">
          {section !== 'tools' && (
            <GlassActionButton
              variant="clear"
              size="sm"
              idleLabel="测试连接"
              loadingLabel="测试中…"
              successLabel="连接正常"
              onAction={async () => {
                await new Promise((r) => window.setTimeout(r, 900))
              }}
            />
          )}
          <div className="ml-auto flex items-center gap-2">
            <GlassButton variant="subtle" size="sm" optical={false} onClick={() => onOpenChange(false)}>
              取消
            </GlassButton>
            <GlassButton
              variant="prominent"
              size="sm"
              onClick={() => {
                onSaveNotice()
                onOpenChange(false)
              }}
            >
              {section === 'tools' ? '保存' : '保存并使用'}
            </GlassButton>
          </div>
        </div>
      </div>
    </GlassDialog>
  )
}
