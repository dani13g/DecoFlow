"use client"

import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  max?: number
  color?: "primary" | "green" | "orange" | "red" | "blue" | "gray"
  showLabel?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
  animated?: boolean
}

const colorStyles = {
  primary: "bg-primary",
  green: "bg-green-500",
  orange: "bg-orange-400",
  red: "bg-red-500",
  blue: "bg-blue-400",
  gray: "bg-gray-400",
}

const sizeStyles = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
}

export default function ProgressBar({
  value,
  max = 100,
  color = "primary",
  showLabel = false,
  size = "md",
  className,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {showLabel && (
        <div className="flex justify-between text-xs font-medium text-[#617c89] dark:text-slate-400">
          <span>התקדמות</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      <div
        className={cn(
          "w-full bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden",
          sizeStyles[size]
        )}
      >
        <div
          className={cn(
            colorStyles[color],
            "h-full rounded-full transition-all duration-500",
            animated && "ease-out"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

