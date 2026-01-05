"use client"

import { useState } from "react"

export type Tab = "overview" | "products" | "assets" | "moodboards"

interface ProjectTabsProps {
  projectId: string
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs = [
  { id: "overview" as Tab, label: "סקירה", icon: "dashboard" },
  { id: "products" as Tab, label: "מוצרים ורכש", icon: "shopping_bag" },
  { id: "assets" as Tab, label: "תוכניות", icon: "chair" },
  { id: "moodboards" as Tab, label: "לוחות השראה", icon: "palette" },
]

export default function ProjectTabs({
  projectId,
  activeTab,
  onTabChange,
}: ProjectTabsProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] border-b border-[#dbe2e6] dark:border-slate-700 px-8 py-3 flex-shrink-0">
      <nav className="flex items-center gap-2 max-w-[1200px] mx-auto w-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-primary/10 text-primary font-bold scale-105"
                : "text-[#617c89] dark:text-slate-400 hover:bg-background-light dark:hover:bg-slate-800 hover:text-primary active:scale-95"
            }`}
          >
            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

