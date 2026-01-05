"use client"

interface ProjectTimelineProps {
  projectId: string
}

interface TimelinePhase {
  id: string
  icon: string
  title: string
  dateRange: string
  status: "completed" | "in-progress" | "upcoming"
  statusLabel: string
}

const phases: TimelinePhase[] = [
  {
    id: "1",
    icon: "lightbulb",
    title: "קונספט",
    dateRange: "10 אוק - 15 אוק",
    status: "completed",
    statusLabel: "הושלם",
  },
  {
    id: "2",
    icon: "architecture",
    title: "תוכניות",
    dateRange: "20 אוק - 05 נוב",
    status: "completed",
    statusLabel: "הושלם",
  },
  {
    id: "3",
    icon: "shopping_cart",
    title: "רכש",
    dateRange: "10 נוב - 20 דצמ",
    status: "in-progress",
    statusLabel: "בביצוע",
  },
  {
    id: "4",
    icon: "construction",
    title: "שיפוץ",
    dateRange: "20 דצמ - 10 ינו",
    status: "upcoming",
    statusLabel: "",
  },
  {
    id: "5",
    icon: "chair",
    title: "התקנה",
    dateRange: "15 ינו - 25 ינו",
    status: "upcoming",
    statusLabel: "",
  },
]

export default function ProjectTimeline({ projectId }: ProjectTimelineProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-[#dbe2e6] dark:border-slate-700 flex justify-between items-center bg-[#fcfdfd] dark:bg-slate-800">
        <h3 className="font-bold text-[#111618] dark:text-white">ציר זמן הפרויקט</h3>
        <button className="text-primary text-sm font-medium hover:underline">
          צפה בלוח המלא
        </button>
      </div>
      <div className="p-6 overflow-x-auto no-scrollbar">
        <div className="min-w-[700px] flex justify-between relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-[#e5e9eb] dark:bg-slate-700 -z-0 mx-10"></div>
          {phases.map((phase) => {
            const isCompleted = phase.status === "completed"
            const isInProgress = phase.status === "in-progress"
            const isUpcoming = phase.status === "upcoming"

            return (
              <div
                key={phase.id}
                className="flex flex-col items-center gap-3 relative z-10 w-32 group cursor-pointer"
              >
                <div
                  className={`size-9 rounded-full flex items-center justify-center border-4 border-white dark:border-[#18262e] shadow-sm ${
                    isCompleted
                      ? "bg-primary text-white"
                      : isInProgress
                      ? "bg-white dark:bg-[#18262e] text-primary border-2 border-primary"
                      : "bg-[#f0f3f4] dark:bg-slate-700 text-[#617c89] dark:text-slate-400 border-2 border-[#dbe2e6] dark:border-slate-600 opacity-60 group-hover:opacity-100 transition-opacity"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {phase.icon}
                  </span>
                </div>
                <div className="text-center">
                  <p
                    className={`font-bold text-sm ${
                      isInProgress
                        ? "text-primary"
                        : isUpcoming
                        ? "text-[#617c89] dark:text-slate-400 font-medium"
                        : "text-[#111618] dark:text-white"
                    }`}
                  >
                    {phase.title}
                  </p>
                  <p
                    className={`text-xs ${
                      isUpcoming
                        ? "text-[#9aaeb8] dark:text-slate-500"
                        : "text-[#617c89] dark:text-slate-400"
                    }`}
                  >
                    {phase.dateRange}
                  </p>
                  {phase.statusLabel && (
                    <span
                      className={`inline-block mt-1 text-[10px] font-bold px-1.5 rounded ${
                        isCompleted
                          ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20"
                          : "text-primary bg-primary/5"
                      }`}
                    >
                      {phase.statusLabel}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

