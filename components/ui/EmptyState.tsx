"use client"

import { ReactNode } from "react"
import Button from "./Button"

interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  children?: ReactNode
}

export default function EmptyState({
  icon = "inbox",
  title,
  description,
  actionLabel,
  onAction,
  children,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="size-16 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-[32px] text-gray-400 dark:text-slate-500">
          {icon}
        </span>
      </div>
      <h3 className="text-lg font-bold text-[#111618] dark:text-white mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-[#617c89] dark:text-slate-400 mb-6 max-w-md">
          {description}
        </p>
      )}
      {children}
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="md">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

