"use client"

import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeStyles = {
  sm: "size-4",
  md: "size-6",
  lg: "size-8",
}

export default function LoadingSpinner({
  size = "md",
  className,
}: LoadingSpinnerProps) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <span
        className={cn(
          "material-symbols-outlined animate-spin text-primary",
          sizeStyles[size]
        )}
      >
        progress_activity
      </span>
    </div>
  )
}

