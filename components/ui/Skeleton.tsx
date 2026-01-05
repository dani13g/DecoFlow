"use client"

import { cn } from "@/lib/utils"

interface SkeletonProps {
  className?: string
  variant?: "text" | "circular" | "rectangular"
  width?: string | number
  height?: string | number
  animated?: boolean
}

export default function Skeleton({
  className,
  variant = "rectangular",
  width,
  height,
  animated = true,
}: SkeletonProps) {
  const baseStyles = "bg-gray-200 dark:bg-slate-700 rounded"
  const variantStyles = {
    text: "h-4 rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  }

  const style: React.CSSProperties = {}
  if (width) style.width = typeof width === "number" ? `${width}px` : width
  if (height) style.height = typeof height === "number" ? `${height}px` : height

  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        animated && "shimmer",
        className
      )}
      style={style}
    />
  )
}

