import type { Sentiment } from "@/lib/types"
import { cn } from "@/lib/utils"

const sentimentConfig: Record<Sentiment, { label: string; className: string }> = {
  positive: {
    label: "+",
    className: "bg-green-500 text-white",
  },
  negative: {
    label: "-",
    className: "bg-red-500 text-white",
  },
  neutral: {
    label: "~",
    className: "bg-gray-500 text-white",
  },
}

interface SentimentIndicatorProps {
  sentiment: Sentiment
  className?: string
}

export function SentimentIndicator({
  sentiment,
  className,
}: SentimentIndicatorProps) {
  const config = sentimentConfig[sentiment]

  return (
    <span
      className={cn(
        "inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-xs font-bold",
        config.className,
        className
      )}
      title={`${sentiment} sentiment`}
    >
      {config.label}
    </span>
  )
}
