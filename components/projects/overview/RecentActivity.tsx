"use client"

interface RecentActivityProps {
  projectId: string
}

interface Activity {
  id: string
  icon: string
  iconBg: string
  iconColor: string
  text: string
  boldText?: string
  timestamp: string
  isLast?: boolean
}

const activities: Activity[] = [
  {
    id: "1",
    icon: "mail",
    iconBg: "bg-blue-100 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    text: "שלחה מייל ללקוח",
    boldText: "דניאל",
    timestamp: "לפני 30 דקות",
  },
  {
    id: "2",
    icon: "check",
    iconBg: "bg-green-100 dark:bg-green-900/20",
    iconColor: "text-green-600 dark:text-green-400",
    text: "אושרה הזמנת",
    boldText: "ספה פינתית",
    timestamp: "היום, 09:15",
  },
  {
    id: "3",
    icon: "attach_money",
    iconBg: "bg-amber-100 dark:bg-amber-900/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    text: "עודכן תקציב תאורה",
    timestamp: "אתמול",
    isLast: true,
  },
]

export default function RecentActivity({ projectId }: RecentActivityProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col p-4">
      <h3 className="font-bold text-[#111618] dark:text-white mb-4">פעילות אחרונה</h3>
      {activities.map((activity) => (
        <div
          key={activity.id}
          className={`flex gap-3 relative ${activity.isLast ? "" : "pb-4"}`}
        >
          {!activity.isLast && (
            <div className="absolute top-2 bottom-0 right-3.5 w-0.5 bg-[#e5e9eb] dark:bg-slate-700"></div>
          )}
          <div
            className={`relative z-10 size-7 rounded-full ${activity.iconBg} ${activity.iconColor} flex items-center justify-center shrink-0 border-2 border-white dark:border-[#18262e]`}
          >
            <span className="material-symbols-outlined text-xs">{activity.icon}</span>
          </div>
          <div>
            <p className="text-sm text-[#111618] dark:text-white">
              {activity.boldText && activity.id === "1" && (
                <span className="font-bold">{activity.boldText} </span>
              )}
              {activity.id === "2" ? (
                <>
                  {activity.text}{" "}
                  <span className="font-medium">{activity.boldText}</span>
                </>
              ) : (
                activity.text
              )}
            </p>
            <p className="text-xs text-[#617c89] dark:text-slate-400">
              {activity.timestamp}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

