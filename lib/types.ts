export type CommentCategory = 'question' | 'positive' | 'complaint' | 'troll' | 'other'
export type Platform = 'facebook' | 'instagram' | 'tiktok'
export type CommentStatus = 'pending' | 'approved' | 'rejected'
export type Sentiment = 'positive' | 'negative' | 'neutral'

export interface AIResponse {
  id: string
  content: string
  generatedAt: Date
  approved: boolean
}

export interface Comment {
  id: string
  platform: Platform
  author: string
  authorAvatar?: string
  content: string
  category: CommentCategory
  sentiment: Sentiment
  timestamp: Date
  status: CommentStatus
  aiResponse?: AIResponse
  postTitle?: string
}

export interface AutomationRule {
  id: string
  name: string
  enabled: boolean
  platform: Platform | 'all'
  triggerKeywords: string[]
  category?: CommentCategory
  autoApprove: boolean
}

export interface PlatformSettings {
  platform: Platform
  connected: boolean
  autoReply: boolean
  lastSync?: Date
}

export interface AISettings {
  tone: 'friendly' | 'professional' | 'casual'
  maxLength: number
  useEmojis: boolean
  maxEmojis: number
  includeGreeting: boolean
  signOff: string
}

export interface DailyStats {
  date: string
  comments: number
  responses: number
  approved: number
  rejected: number
}

export interface CategoryStats {
  category: CommentCategory
  count: number
  percentage: number
}

export interface PlatformStats {
  platform: Platform
  count: number
  percentage: number
}

export interface SentimentStats {
  sentiment: Sentiment
  count: number
  percentage: number
}
