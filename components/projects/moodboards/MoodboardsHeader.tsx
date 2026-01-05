"use client"

import Button from "@/components/ui/Button"

interface MoodboardsHeaderProps {
  projectId: string
}

export default function MoodboardsHeader({ projectId }: MoodboardsHeaderProps) {
  return (
    <div className="px-8 pt-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-[#111618] dark:text-white text-2xl font-bold tracking-tight mb-1">
            ניהול פרויקט ת"א
          </h2>
          <p className="text-sm text-[#617c89] dark:text-[#94a3b8]">
            עודכן לאחרונה לפני 3 שעות
          </p>
        </div>
        <Button variant="primary" size="md">
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>לוח חדש</span>
        </Button>
      </div>
    </div>
  )
}

