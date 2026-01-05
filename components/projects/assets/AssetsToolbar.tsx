"use client"

import { useState } from "react"

interface AssetsToolbarProps {
  projectId: string
}

type ViewMode = "list" | "grid"

export default function AssetsToolbar({ projectId }: AssetsToolbarProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid")

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex gap-2 bg-white dark:bg-[#18262e] rounded-lg p-1 border border-[#e5e7eb] dark:border-slate-700 shadow-sm">
        <button
          onClick={() => setViewMode("list")}
          className={`p-2 rounded hover:bg-[#f0f3f4] dark:hover:bg-slate-800 flex items-center justify-center transition-colors ${
            viewMode === "list"
              ? "bg-[#f0f3f4] dark:bg-slate-800 text-primary"
              : "text-[#111618] dark:text-white"
          }`}
          title="תצוגת רשימה"
        >
          <span className="material-symbols-outlined">view_list</span>
        </button>
        <button
          onClick={() => setViewMode("grid")}
          className={`p-2 rounded flex items-center justify-center transition-colors ${
            viewMode === "grid"
              ? "bg-[#f0f3f4] dark:bg-slate-800 text-primary"
              : "text-[#111618] dark:text-white hover:bg-[#f0f3f4] dark:hover:bg-slate-800"
          }`}
          title="תצוגת גריד"
        >
          <span className="material-symbols-outlined">grid_view</span>
        </button>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#617c89] dark:text-slate-400">מיון לפי:</span>
          <button className="flex items-center gap-1 text-sm font-medium text-[#111618] dark:text-white hover:bg-white dark:hover:bg-slate-800 px-3 py-2 rounded-lg transition-colors">
            תאריך עדכון
            <span className="material-symbols-outlined text-[18px]">sort</span>
          </button>
        </div>
        <button className="flex items-center justify-center overflow-hidden rounded-lg h-10 bg-white dark:bg-[#18262e] border border-[#e5e7eb] dark:border-slate-700 text-[#111618] dark:text-white gap-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-slate-800 px-4 transition-colors shadow-sm">
          <span className="material-symbols-outlined text-[20px]">create_new_folder</span>
          <span className="truncate">תיקייה חדשה</span>
        </button>
        <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary text-white gap-2 text-sm font-bold px-5 shadow-sm hover:bg-[#259cc9] transition-colors">
          <span className="material-symbols-outlined text-[20px]">cloud_upload</span>
          <span className="truncate">העלאת קובץ</span>
        </button>
      </div>
    </div>
  )
}

