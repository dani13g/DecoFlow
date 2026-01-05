"use client"

interface ProjectStatsProps {
  projectId: string
}

export default function ProjectStats({ projectId }: ProjectStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col gap-1">
        <p className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
          תקציב כולל
        </p>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">₪450,000</p>
        <div className="w-full bg-[#f0f3f4] dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-primary h-full rounded-full"
            style={{ width: "75%" }}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col gap-1">
        <p className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
          תקציב שנותר
        </p>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">₪120,500</p>
        <div className="w-full bg-[#f0f3f4] dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-green-500 h-full rounded-full"
            style={{ width: "25%" }}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col gap-1">
        <p className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
          פריטים שנרכשו
        </p>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">34/50</p>
        <div className="w-full bg-[#f0f3f4] dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-amber-400 h-full rounded-full"
            style={{ width: "68%" }}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col gap-1">
        <p className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
          ימי עבודה
        </p>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">45</p>
        <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">trending_up</span>
          <span>בתכנון</span>
        </p>
      </div>
    </div>
  )
}

