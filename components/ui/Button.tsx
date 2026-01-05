"use client"

import { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
  children: ReactNode
}

const variantStyles = {
  primary:
    "bg-primary hover:bg-primary-hover text-white shadow-sm shadow-primary/20 active:scale-95",
  secondary:
    "bg-[#f0f3f4] dark:bg-slate-800 hover:bg-[#e1e6e9] dark:hover:bg-slate-700 text-[#111618] dark:text-white border border-[#dbe2e6] dark:border-slate-700 active:scale-95",
  ghost:
    "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-800 text-[#617c89] dark:text-slate-400 hover:text-[#111618] dark:hover:text-white active:scale-95",
  outline:
    "bg-white dark:bg-[#18262e] border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-[#111618] dark:text-white active:scale-95",
  danger:
    "bg-red-500 hover:bg-red-600 text-white shadow-sm active:scale-95",
}

const sizeStyles = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
}

export default function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="material-symbols-outlined animate-spin text-lg">
            progress_activity
          </span>
          <span>טוען...</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}

