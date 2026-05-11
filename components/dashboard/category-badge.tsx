import type { CommentCategory } from "@/lib/types"
import { cn } from "@/lib/utils"
import {
  HelpCircle,
  ThumbsUp,
  AlertTriangle,
  Ban,
  MoreHorizontal,
} from "lucide-react"

const categoryConfig: Record<
  CommentCategory,
  { label: string; icon: typeof HelpCircle; className: string }
> = {
  question: {
    label: "Question",
    icon: HelpCircle,
    className: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  },
  positive: {
    label: "Positive",
    icon: ThumbsUp,
    className: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  complaint: {
    label: "Complaint",
    icon: AlertTriangle,
    className: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  },
  troll: {
    label: "Troll",
    icon: Ban,
    className: "bg-red-500/10 text-red-400 border-red-500/20",
  },
  other: {
    label: "Other",
    icon: MoreHorizontal,
    className: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  },
}

interface CategoryBadgeProps {
  category: CommentCategory
  showIcon?: boolean
  className?: string
}

export function CategoryBadge({
  category,
  showIcon = true,
  className,
}: CategoryBadgeProps) {
  const config = categoryConfig[category]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-xs font-medium",
        config.className,
        className
      )}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {config.label}
    </span>
  )
}
