"use client"

import { cn } from "@/lib/utils"

interface ShimmerProps {
  className?: string
  width?: string | number
  height?: string | number
}

export default function Shimmer({
  className,
  width = "100%",
  height = "100%",
}: ShimmerProps) {
  const style: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  }

  return (
    <div
      className={cn("shimmer rounded", className)}
      style={style}
    />
  )
}

