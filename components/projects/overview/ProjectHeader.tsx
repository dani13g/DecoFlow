"use client"

interface ProjectHeaderProps {
  projectId: string
}

export default function ProjectHeader({ projectId }: ProjectHeaderProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl p-6 border border-[#dbe2e6] dark:border-slate-700 shadow-sm">
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="flex gap-5 items-center">
          <div
            className="size-20 md:size-24 rounded-lg bg-cover bg-center shadow-inner"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAccI3AVFABDChn-BfG5xqkpYWC0dKXLL6SeTVO8qUG4nHGgTGNJMxUP4xwdo8PXcvRQbululMTI9cW6ym4y7H_WpGTCMoneLOV5Jf3eEWXV9Gge3rO23EZeDD8SramK0Tvl_n5jWowvk2PJ1rkCRUgL2O_DHP4bJRLXwJ60oF-VtrFKmouL_dTLcoGO8frSrwGXFj5LttJjwRzQzQ_OGlYXfr6_gdias9VhGCeVMc4tQqe5pxYNbkI-jQ9NgBsiMQDCI9BGrv8JrMo')",
            }}
          />
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-[#111618] dark:text-white">
                פנטהאוז תל אביב
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800">
                בתהליך עבודה
              </span>
            </div>
            <div className="flex flex-col gap-1 text-[#617c89] dark:text-slate-400 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">person</span>
                <span>לקוח: משפחת כהן</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">location_on</span>
                <span>רוטשילד 14, תל אביב</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-[#f0f3f4] dark:bg-slate-800 hover:bg-[#e1e6e9] dark:hover:bg-slate-700 text-[#111618] dark:text-white font-medium py-2 px-4 rounded-lg transition-colors border border-[#dbe2e6] dark:border-slate-700">
            <span className="material-symbols-outlined text-lg">edit</span>
            <span>ערוך פרטים</span>
          </button>
          <button className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-[#f0f3f4] dark:bg-slate-800 hover:bg-[#e1e6e9] dark:hover:bg-slate-700 text-[#111618] dark:text-white font-medium py-2 px-4 rounded-lg transition-colors border border-[#dbe2e6] dark:border-slate-700">
            <span className="material-symbols-outlined text-lg">share</span>
            <span>שתף</span>
          </button>
        </div>
      </div>
    </div>
  )
}

