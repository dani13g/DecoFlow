"use client"

import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: "in-progress" | "completed" | "pending" | "archived" | "draft" | "ordered" | "delivered"
  label: string
  size?: "sm" | "md"
  showIcon?: boolean
  className?: string
}

const statusConfig = {
  "in-progress": {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-100 dark:border-blue-800",
    icon: "w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse",
  },
  completed: {
    bg: "bg-green-50 dark:bg-green-900/20",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-100 dark:border-green-800",
    icon: "check_circle",
  },
  pending: {
    bg: "bg-orange-50 dark:bg-orange-900/20",
    text: "text-orange-700 dark:text-orange-400",
    border: "border-orange-100 dark:border-orange-800",
    icon: "hourglass_empty",
  },
  archived: {
    bg: "bg-gray-100 dark:bg-gray-800",
    text: "text-gray-600 dark:text-gray-400",
    border: "border-gray-200 dark:border-gray-700",
    icon: "archive",
  },
  draft: {
    bg: "bg-gray-100 dark:bg-gray-800",
    text: "text-gray-600 dark:text-gray-400",
    border: "border-gray-200 dark:border-gray-700",
    icon: "edit",
  },
  ordered: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-100 dark:border-blue-800",
    icon: "shopping_cart",
  },
  delivered: {
    bg: "bg-green-50 dark:bg-green-900/20",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-100 dark:border-green-800",
    icon: "inventory_2",
  },
}

const sizeStyles = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-1 text-xs",
}

export default function StatusBadge({
  status,
  label,
  size = "md",
  showIcon = true,
  className,
}: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-bold border transition-colors",
        config.bg,
        config.text,
        config.border,
        sizeStyles[size],
        className
      )}
    >
      {showIcon && (
        <>
          {status === "in-progress" ? (
            <span className={config.icon}></span>
          ) : typeof config.icon === "string" ? (
            <span className="material-symbols-outlined text-[14px]">
              {config.icon}
            </span>
          ) : null}
        </>
      )}
      {label}
    </span>
  )
}

