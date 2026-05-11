import type { Platform } from "@/lib/types"
import { cn } from "@/lib/utils"

const platformConfig: Record<Platform, { label: string; className: string }> = {
  facebook: {
    label: "FB",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  instagram: {
    label: "IG",
    className: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  },
  tiktok: {
    label: "TT",
    className: "bg-white/10 text-white border-white/20",
  },
}

interface PlatformBadgeProps {
  platform: Platform
  className?: string
}

export function PlatformBadge({ platform, className }: PlatformBadgeProps) {
  const config = platformConfig[platform]

  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
