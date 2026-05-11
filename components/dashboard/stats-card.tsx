import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  trend?: {
    value: number
    direction: "up" | "down" | "neutral"
  }
  icon?: React.ReactNode
  className?: string
}

export function StatsCard({
  title,
  value,
  trend,
  icon,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn("bg-card", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {title}
            </p>
            <p className="font-mono text-3xl font-bold tracking-tight">
              {value}
            </p>
            {trend && (
              <div
                className={cn(
                  "flex items-center gap-1 font-mono text-xs",
                  trend.direction === "up" && "text-green-400",
                  trend.direction === "down" && "text-red-400",
                  trend.direction === "neutral" && "text-muted-foreground"
                )}
              >
                {trend.direction === "up" && <TrendingUp className="h-3 w-3" />}
                {trend.direction === "down" && (
                  <TrendingDown className="h-3 w-3" />
                )}
                {trend.direction === "neutral" && <Minus className="h-3 w-3" />}
                <span>
                  {trend.direction !== "neutral" && (
                    <>{trend.direction === "up" ? "+" : "-"}</>
                  )}
                  {trend.value}%
                </span>
              </div>
            )}
          </div>
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded bg-muted text-muted-foreground">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
