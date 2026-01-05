"use client"

interface Task {
  id: string
  title: string
  subtitle: string
  urgent?: boolean
}

const tasks: Task[] = [
  {
    id: "1",
    title: "אישור תכניות חשמל - דירת גג",
    subtitle: "14:00 • ישיבת זום",
    urgent: true,
  },
  {
    id: "2",
    title: "בחירת גוונים - וילה בקיסריה",
    subtitle: "המתנה לאישור לקוח",
  },
  {
    id: "3",
    title: "הזמנת ריצוף - משרדי הייטק",
    subtitle: "ספק: נגב קרמיקה",
  },
]

export default function TasksSection() {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-slate-200 dark:border-slate-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          משימות להיום
        </h3>
        <button className="text-primary text-sm font-medium hover:underline">
          הוסף משימה
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group cursor-pointer"
          >
            <div className="size-5 rounded border-2 border-slate-300 dark:border-slate-600 group-hover:border-primary transition-colors"></div>
            <div className="flex-1">
              <p
                className={`text-sm font-medium text-slate-900 dark:text-white ${
                  task.urgent ? "decoration-slate-400" : ""
                }`}
              >
                {task.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {task.subtitle}
              </p>
            </div>
            {task.urgent && (
              <span className="px-2 py-1 rounded bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-medium">
                דחוף
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

