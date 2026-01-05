"use client"

import { useState } from "react"

type FilterTab = "all" | "active" | "completed" | "archived"

const filterTabs = [
  { id: "all" as FilterTab, label: "הכל" },
  { id: "active" as FilterTab, label: "פעיל" },
  { id: "completed" as FilterTab, label: "הסתיים" },
  { id: "archived" as FilterTab, label: "ארכיון" },
]

export default function ProjectsFilter() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all")

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-white dark:bg-[#18262e] p-2 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
      <div className="flex items-center p-1 gap-1 overflow-x-auto max-w-full w-full lg:w-auto no-scrollbar">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-primary text-white font-bold shadow-sm scale-105"
                : "text-[#617c89] hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-[#111618] dark:hover:text-white active:scale-95"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 w-full lg:w-auto px-2 pb-2 lg:pb-0">
        <div className="relative flex-1 lg:w-64 group">
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            search
          </span>
          <input
            className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg py-2.5 pr-10 pl-4 text-sm focus:ring-2 focus:ring-primary/20 placeholder-gray-400 text-[#111618] dark:text-white"
            placeholder="חיפוש פרויקט..."
            type="text"
          />
        </div>
        <div className="h-6 w-[1px] bg-gray-200 dark:bg-slate-700 hidden lg:block"></div>
        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#617c89] dark:text-slate-400 hover:text-[#111618] dark:hover:text-white bg-background-light dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg transition-all duration-200 whitespace-nowrap active:scale-95">
          <span className="material-symbols-outlined text-[20px]">sort</span>
          <span>מיון לפי</span>
        </button>
      </div>
    </div>
  )
}

