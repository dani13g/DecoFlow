"use client"

interface Meeting {
  id: string
  day: number
  month: string
  title: string
  time: string
  location: string
}

const meetings: Meeting[] = [
  {
    id: "1",
    day: 24,
    month: "אוק'",
    title: "פגישת היכרות - משפחת לוי",
    time: "10:00 - 11:30",
    location: "משרד",
  },
  {
    id: "2",
    day: 25,
    month: "אוק'",
    title: "סיור שטח - משרדי הייטק",
    time: "09:00 - 12:00",
    location: "הרצליה פיתוח",
  },
  {
    id: "3",
    day: 26,
    month: "אוק'",
    title: "בחירת סניטריה - וילה בקיסריה",
    time: "13:00 - 15:00",
    location: "אולם תצוגה",
  },
]

export default function MeetingsSection() {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-slate-200 dark:border-slate-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          פגישות קרובות
        </h3>
        <span className="material-symbols-outlined text-slate-400">
          calendar_month
        </span>
      </div>

      <div className="space-y-4">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="flex gap-4">
            <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-800 rounded-lg p-2 min-w-[60px]">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {meeting.month}
              </span>
              <span className="text-xl font-bold text-slate-900 dark:text-white">
                {meeting.day}
              </span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {meeting.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {meeting.time} • {meeting.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

