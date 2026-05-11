"use client"

import { useState } from "react"
import { formatDistanceToNow } from "date-fns"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PlatformBadge } from "./platform-badge"
import { CategoryBadge } from "./category-badge"
import { SentimentIndicator } from "./sentiment-indicator"
import { AIResponsePanel } from "./ai-response-panel"
import type { Comment } from "@/lib/types"

interface CommentCardProps {
  comment: Comment
  onApprove?: (commentId: string, response: string) => void
  onReject?: (commentId: string) => void
  onRegenerate?: (commentId: string) => void
}

export function CommentCard({
  comment,
  onApprove,
  onReject,
  onRegenerate,
}: CommentCardProps) {
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [localResponse, setLocalResponse] = useState(comment.aiResponse)

  const handleRegenerate = async () => {
    setIsRegenerating(true)
    // Simulate AI regeneration
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    const newResponses = [
      "Thanks for reaching out! We appreciate your feedback and will get back to you shortly.",
      "We hear you! Our team is looking into this and will provide an update soon.",
      "Thank you for your message! We value your input and are here to help.",
    ]
    
    setLocalResponse({
      id: `ai-${Date.now()}`,
      content: newResponses[Math.floor(Math.random() * newResponses.length)],
      generatedAt: new Date(),
      approved: false,
    })
    
    setIsRegenerating(false)
    onRegenerate?.(comment.id)
  }

  const handleApprove = (content: string) => {
    onApprove?.(comment.id, content)
  }

  const handleReject = () => {
    onReject?.(comment.id)
  }

  return (
    <Card className="bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-mono text-sm uppercase">
              {comment.author.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-medium">
                  {comment.author}
                </span>
                <PlatformBadge platform={comment.platform} />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>
                  {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                </span>
                {comment.postTitle && (
                  <>
                    <span>on</span>
                    <span className="font-medium text-foreground">
                      {comment.postTitle}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CategoryBadge category={comment.category} />
            <SentimentIndicator sentiment={comment.sentiment} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-mono text-sm leading-relaxed text-foreground">
          {comment.content}
        </p>

        <AIResponsePanel
          response={localResponse}
          onApprove={handleApprove}
          onReject={handleReject}
          onRegenerate={handleRegenerate}
          isRegenerating={isRegenerating}
        />
      </CardContent>
    </Card>
  )
}
