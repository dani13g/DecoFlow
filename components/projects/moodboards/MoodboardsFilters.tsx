"use client"

import { useState } from "react"

interface MoodboardsFiltersProps {
  projectId: string
}

type RoomFilter = "all" | "living" | "kitchen" | "bedroom" | "bathroom"

const roomFilters = [
  { id: "all" as RoomFilter, label: "הכל" },
  { id: "living" as RoomFilter, label: "סלון" },
  { id: "kitchen" as RoomFilter, label: "מטבח" },
  { id: "bedroom" as RoomFilter, label: "חדר שינה" },
  { id: "bathroom" as RoomFilter, label: "חדרי רחצה" },
]

export default function MoodboardsFilters({
  projectId,
}: MoodboardsFiltersProps) {
  const [activeFilter, setActiveFilter] = useState<RoomFilter>("all")

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div className="flex flex-wrap gap-2">
        {roomFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium shadow-sm transition-all duration-200 ${
              activeFilter === filter.id
                ? "bg-[#111618] dark:bg-white text-white dark:text-[#111618] scale-105"
                : "bg-white dark:bg-[#1a262d] border border-[#e5e7eb] dark:border-[#2d3748] text-[#617c89] dark:text-[#94a3b8] hover:bg-[#f0f3f4] dark:hover:bg-[#2d3748] hover:text-[#111618] dark:hover:text-white active:scale-95"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 h-9 px-3 rounded-lg bg-white dark:bg-[#1a262d] border border-[#e5e7eb] dark:border-[#2d3748] hover:bg-[#f9fafb] dark:hover:bg-[#2d3748] transition-all duration-200 active:scale-95">
          <span className="text-[#111618] dark:text-gray-200 text-sm font-medium">
            תאריך יצירה
          </span>
          <span className="material-symbols-outlined text-[#617c89] dark:text-[#94a3b8] text-[20px]">
            expand_more
          </span>
        </button>
        <button className="flex items-center gap-2 h-9 px-3 rounded-lg bg-white dark:bg-[#1a262d] border border-[#e5e7eb] dark:border-[#2d3748] hover:bg-[#f9fafb] dark:hover:bg-[#2d3748] transition-all duration-200 active:scale-95">
          <span className="text-[#111618] dark:text-gray-200 text-sm font-medium">
            סוג חדר
          </span>
          <span className="material-symbols-outlined text-[#617c89] dark:text-[#94a3b8] text-[20px]">
            expand_more
          </span>
        </button>
      </div>
    </div>
  )
}

