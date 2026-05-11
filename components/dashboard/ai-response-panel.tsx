"use client"

import { useState } from "react"
import { Bot, RefreshCw, Check, X, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { AIResponse } from "@/lib/types"
import { cn } from "@/lib/utils"

interface AIResponsePanelProps {
  response?: AIResponse
  onApprove: (content: string) => void
  onReject: () => void
  onRegenerate: () => void
  isRegenerating?: boolean
}

export function AIResponsePanel({
  response,
  onApprove,
  onReject,
  onRegenerate,
  isRegenerating = false,
}: AIResponsePanelProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState(response?.content || "")

  const handleApprove = () => {
    onApprove(editedContent)
    setIsEditing(false)
  }

  const handleRegenerate = () => {
    setIsEditing(false)
    onRegenerate()
  }

  const charCount = editedContent.length
  const maxChars = 280

  if (!response) {
    return (
      <div className="rounded border border-dashed border-border bg-muted/30 p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Bot className="h-4 w-4" />
          <span className="font-mono text-sm">No AI response generated</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={onRegenerate}
          disabled={isRegenerating}
        >
          {isRegenerating ? (
            <>
              <RefreshCw className="mr-2 h-3 w-3 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Bot className="mr-2 h-3 w-3" />
              Generate Response
            </>
          )}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-3 rounded border border-border bg-muted/30 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Bot className="h-4 w-4" />
          <span className="font-mono text-xs uppercase tracking-wider">
            AI Suggested Response
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => {
              setEditedContent(response.content)
              setIsEditing(!isEditing)
            }}
          >
            <Edit3 className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleRegenerate}
            disabled={isRegenerating}
          >
            <RefreshCw
              className={cn("h-3 w-3", isRegenerating && "animate-spin")}
            />
          </Button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-2">
          <Textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="min-h-[100px] resize-none bg-background font-mono text-sm"
            placeholder="Edit the AI response..."
          />
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "font-mono text-xs",
                charCount > maxChars ? "text-red-400" : "text-muted-foreground"
              )}
            >
              {charCount}/{maxChars}
            </span>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleApprove}
                disabled={charCount > maxChars}
              >
                Save & Approve
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="font-mono text-sm leading-relaxed text-foreground">
            {response.content}
          </p>

          <div className="flex items-center gap-2 pt-2">
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700"
              onClick={handleApprove}
            >
              <Check className="mr-2 h-3 w-3" />
              Approve
            </Button>
            <Button variant="outline" size="sm" onClick={onReject}>
              <X className="mr-2 h-3 w-3" />
              Reject
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
