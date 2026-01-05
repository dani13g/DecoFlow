"use client"

interface StatCard {
  icon: string
  label: string
  value: string
  color: "blue" | "orange" | "red"
}

const stats: StatCard[] = [
  {
    icon: "apartment",
    label: "פרויקטים פעילים",
    value: "5",
    color: "blue",
  },
  {
    icon: "assignment",
    label: "משימות ממתינות",
    value: "12",
    color: "orange",
  },
  {
    icon: "event_busy",
    label: "דדליינים קרובים",
    value: "3",
    color: "red",
  },
]

const colorClasses = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    text: "text-blue-600 dark:text-blue-400",
  },
  orange: {
    bg: "bg-orange-50 dark:bg-orange-900/20",
    text: "text-orange-600 dark:text-orange-400",
  },
  red: {
    bg: "bg-red-50 dark:bg-red-900/20",
    text: "text-red-600 dark:text-red-400",
  },
}

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {stats.map((stat) => {
        const colors = colorClasses[stat.color]
        return (
          <div
            key={stat.label}
            className="bg-white dark:bg-[#18262e] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-start gap-4 transition-transform hover:-translate-y-1 duration-300"
          >
            <div
              className={`size-12 rounded-lg ${colors.bg} ${colors.text} flex items-center justify-center`}
            >
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">
                {stat.label}
              </p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </h3>
            </div>
          </div>
        )
      })}
    </div>
  )
}

