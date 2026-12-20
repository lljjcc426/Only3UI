export type ReaderMode = 'pdf' | 'original' | 'parallel' | 'chinese'
export type ShelfView = 'all' | 'starred' | 'archived' | string // string = folder id

export interface Folder {
  id: string
  name: string
}

export interface EquationSymbol {
  id: string
  symbol: string
  latex: string
  meaning: string
}

export interface PaperBlock {
  id: string
  page: number
  role: 'title' | 'author' | 'heading' | 'subheading' | 'body' | 'caption' | 'formula' | 'figure' | 'table' | 'reference'
  original: string
  translation?: string
  emphasis?: 'method' | 'result'
  equationNumber?: string
  latex?: string
  symbols?: EquationSymbol[]
  figureVariant?: 'checkerboard' | 'architecture' | 'curve'
  figureLabels?: { id: string; en: string; zh: string; x: number; y: number; w: number; h: number }[]
  table?: {
    caption: string
    headers: string[]
    rows: string[][]
    zhCaption: string
    zhHeaders: string[]
    zhRows: string[][]
  }
}

export interface PaperItem {
  id: string
  title: string
  shortTitle: string
  authors: string
  year: number
  venue: string
  filename: string
  pageCount: number
  lastPage: number
  starred: boolean
  archived: boolean
  isExample?: boolean
  folderId: string | null
  reflowReady: boolean
  translatedCount: number
  totalBlocks: number
  addedAt: string
  accent: string
  blocks: PaperBlock[]
}

export interface QuoteItem {
  id: string
  paperId: string
  paperTitle: string
  page: number
  text: string
  isTranslation?: boolean
  isImage?: boolean
  equationNumber?: string
  equationLatex?: string
  selectedSymbol?: string
}

export interface AnswerActivity {
  seconds: number
  firstTextMs: number
  steps: string[]
  inputTokens: number
  cachedTokens: number
  outputTokens: number
  capacityTokens: number
  omittedTurns?: number
  searchTokens?: { input: number; output: number }
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  model?: string
  timestamp: string
  papers?: { id: string; title: string; page: number; excerpt?: boolean }[]
  quotes?: QuoteItem[]
  relatedChatIds?: string[]
  activity?: AnswerActivity
}

export interface ConversationItem {
  id: string
  projectId: string | null
  title: string
  pinned?: boolean
  archived?: boolean
  unread?: boolean
  branchedFrom?: string
  updatedAt: string
  draft: string
  attachmentIds: string[]
  quotes: QuoteItem[]
  relatedChatIds: string[]
  messages: ChatMessage[]
}

export interface ModelOption {
  id: string
  name: string
  provider: string
  efforts: ('low' | 'medium' | 'high' | 'xhigh')[]
  defaultEffort: 'low' | 'medium' | 'high' | 'xhigh'
  baseWindow: number
  extendedWindow?: number
}

export type ProviderKey = 'chatGPT' | 'openai' | 'deepseek' | 'gemini' | 'anthropic' | 'openrouter' | 'custom'
