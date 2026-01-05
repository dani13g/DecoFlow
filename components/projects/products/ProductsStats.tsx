"use client"

interface ProductsStatsProps {
  projectId: string
}

export default function ProductsStats({ projectId }: ProductsStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col gap-3 group hover:border-primary/30 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
            תקציב כולל
          </span>
          <div className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-lg">attach_money</span>
          </div>
        </div>
        <div>
          <p className="text-2xl font-bold text-[#111618] dark:text-white">₪150,000</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1 font-medium">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span>במסגרת התקציב</span>
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col gap-3 hover:border-primary/30 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
            הוזמנו
          </span>
          <div className="size-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-500">
            <span className="material-symbols-outlined text-lg">shopping_cart</span>
          </div>
        </div>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">12</p>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col gap-3 hover:border-primary/30 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
            ממתין לאישור
          </span>
          <div className="size-8 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
            <span className="material-symbols-outlined text-lg">hourglass_empty</span>
          </div>
        </div>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">5</p>
      </div>

      <div className="bg-white dark:bg-[#18262e] p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col gap-3 hover:border-primary/30 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[#617c89] dark:text-slate-400 text-sm font-medium">
            נמסרו באתר
          </span>
          <div className="size-8 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-500">
            <span className="material-symbols-outlined text-lg">inventory_2</span>
          </div>
        </div>
        <p className="text-2xl font-bold text-[#111618] dark:text-white">8</p>
      </div>
    </div>
  )
}

