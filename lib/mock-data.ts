import type {
  Comment,
  AutomationRule,
  PlatformSettings,
  AISettings,
  DailyStats,
  CategoryStats,
  PlatformStats,
  SentimentStats,
} from './types'

export const mockComments: Comment[] = [
  {
    id: '1',
    platform: 'instagram',
    author: 'sarah_designs',
    content: 'Love this product! When will the new colors be available?',
    category: 'question',
    sentiment: 'positive',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    status: 'pending',
    postTitle: 'New Summer Collection',
    aiResponse: {
      id: 'ai-1',
      content: 'Thank you so much for your kind words! The new colors will be launching next week. Follow us for updates!',
      generatedAt: new Date(Date.now() - 1000 * 60 * 4),
      approved: false,
    },
  },
  {
    id: '2',
    platform: 'facebook',
    author: 'Mike Johnson',
    content: 'Been waiting for my order for 2 weeks now. This is unacceptable!',
    category: 'complaint',
    sentiment: 'negative',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    status: 'pending',
    postTitle: 'Customer Support Update',
    aiResponse: {
      id: 'ai-2',
      content: 'We sincerely apologize for the delay, Mike. Please DM us your order number and we will prioritize your shipment immediately.',
      generatedAt: new Date(Date.now() - 1000 * 60 * 14),
      approved: false,
    },
  },
  {
    id: '3',
    platform: 'tiktok',
    author: 'techie_tom',
    content: 'This is literally the best thing I have seen all week! Sharing with all my friends!',
    category: 'positive',
    sentiment: 'positive',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: 'pending',
    postTitle: 'Product Demo Video',
    aiResponse: {
      id: 'ai-3',
      content: 'You just made our day! Thanks for spreading the word. Tag us when you share!',
      generatedAt: new Date(Date.now() - 1000 * 60 * 29),
      approved: false,
    },
  },
  {
    id: '4',
    platform: 'instagram',
    author: 'skeptical_steve',
    content: 'Looks fake. Probably another scam.',
    category: 'troll',
    sentiment: 'negative',
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    status: 'pending',
    postTitle: 'Customer Reviews',
    aiResponse: {
      id: 'ai-4',
      content: 'We understand your concerns! Feel free to check our verified reviews and reach out with any questions.',
      generatedAt: new Date(Date.now() - 1000 * 60 * 44),
      approved: false,
    },
  },
  {
    id: '5',
    platform: 'facebook',
    author: 'Jenny Williams',
    content: 'What materials are these made from? Looking for sustainable options.',
    category: 'question',
    sentiment: 'neutral',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    status: 'pending',
    postTitle: 'New Product Line',
    aiResponse: {
      id: 'ai-5',
      content: 'Great question, Jenny! All our products are made from 100% recycled materials. Check out our sustainability page for more details!',
      generatedAt: new Date(Date.now() - 1000 * 60 * 59),
      approved: false,
    },
  },
  {
    id: '6',
    platform: 'tiktok',
    author: 'daily_deals_dan',
    content: 'Check out my profile for better deals!!!',
    category: 'troll',
    sentiment: 'neutral',
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    status: 'pending',
    postTitle: 'Flash Sale Announcement',
    aiResponse: {
      id: 'ai-6',
      content: 'Thanks for stopping by! Our official deals are always posted here first.',
      generatedAt: new Date(Date.now() - 1000 * 60 * 89),
      approved: false,
    },
  },
]

export const mockApprovedResponses: Comment[] = [
  {
    id: '101',
    platform: 'instagram',
    author: 'happy_customer',
    content: 'Just received my order and it is perfect!',
    category: 'positive',
    sentiment: 'positive',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: 'approved',
    postTitle: 'Unboxing Experience',
    aiResponse: {
      id: 'ai-101',
      content: 'So happy to hear this! Thank you for choosing us. Enjoy!',
      generatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      approved: true,
    },
  },
  {
    id: '102',
    platform: 'facebook',
    author: 'Curious Carl',
    content: 'Do you ship internationally?',
    category: 'question',
    sentiment: 'neutral',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    status: 'approved',
    postTitle: 'Shipping Info',
    aiResponse: {
      id: 'ai-102',
      content: 'Yes, we ship to over 50 countries! Check our shipping page for rates and delivery times.',
      generatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
      approved: true,
    },
  },
  {
    id: '103',
    platform: 'tiktok',
    author: 'viral_viewer',
    content: 'This video is fire!',
    category: 'positive',
    sentiment: 'positive',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    status: 'approved',
    postTitle: 'Behind the Scenes',
    aiResponse: {
      id: 'ai-103',
      content: 'Thanks for the love! More content coming soon!',
      generatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
      approved: true,
    },
  },
]

export const mockAutomationRules: AutomationRule[] = [
  {
    id: 'rule-1',
    name: 'Auto-approve positive comments',
    enabled: true,
    platform: 'all',
    triggerKeywords: ['love', 'amazing', 'great', 'awesome', 'perfect'],
    category: 'positive',
    autoApprove: true,
  },
  {
    id: 'rule-2',
    name: 'Flag complaint keywords',
    enabled: true,
    platform: 'all',
    triggerKeywords: ['refund', 'complaint', 'terrible', 'worst', 'scam'],
    category: 'complaint',
    autoApprove: false,
  },
  {
    id: 'rule-3',
    name: 'Instagram question handler',
    enabled: false,
    platform: 'instagram',
    triggerKeywords: ['when', 'how', 'where', 'what', '?'],
    category: 'question',
    autoApprove: false,
  },
]

export const mockPlatformSettings: PlatformSettings[] = [
  {
    platform: 'facebook',
    connected: true,
    autoReply: true,
    lastSync: new Date(Date.now() - 1000 * 60 * 2),
  },
  {
    platform: 'instagram',
    connected: true,
    autoReply: true,
    lastSync: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    platform: 'tiktok',
    connected: true,
    autoReply: false,
    lastSync: new Date(Date.now() - 1000 * 60 * 10),
  },
]

export const mockAISettings: AISettings = {
  tone: 'friendly',
  maxLength: 280,
  useEmojis: true,
  maxEmojis: 2,
  includeGreeting: true,
  signOff: 'Best regards',
}

export const mockDailyStats: DailyStats[] = [
  { date: '2024-01-01', comments: 45, responses: 42, approved: 38, rejected: 4 },
  { date: '2024-01-02', comments: 52, responses: 50, approved: 45, rejected: 5 },
  { date: '2024-01-03', comments: 38, responses: 35, approved: 32, rejected: 3 },
  { date: '2024-01-04', comments: 61, responses: 58, approved: 52, rejected: 6 },
  { date: '2024-01-05', comments: 73, responses: 70, approved: 65, rejected: 5 },
  { date: '2024-01-06', comments: 55, responses: 52, approved: 48, rejected: 4 },
  { date: '2024-01-07', comments: 48, responses: 45, approved: 41, rejected: 4 },
]

export const mockCategoryStats: CategoryStats[] = [
  { category: 'question', count: 124, percentage: 35 },
  { category: 'positive', count: 98, percentage: 28 },
  { category: 'complaint', count: 56, percentage: 16 },
  { category: 'troll', count: 42, percentage: 12 },
  { category: 'other', count: 32, percentage: 9 },
]

export const mockPlatformStats: PlatformStats[] = [
  { platform: 'instagram', count: 156, percentage: 44 },
  { platform: 'facebook', count: 112, percentage: 32 },
  { platform: 'tiktok', count: 84, percentage: 24 },
]

export const mockSentimentStats: SentimentStats[] = [
  { sentiment: 'positive', count: 178, percentage: 51 },
  { sentiment: 'neutral', count: 112, percentage: 32 },
  { sentiment: 'negative', count: 62, percentage: 17 },
]

export const overviewStats = {
  totalComments: 352,
  responseRate: 94,
  avgResponseTime: '2.3 min',
  engagementIncrease: 23,
  pendingComments: 6,
  approvedToday: 45,
}
