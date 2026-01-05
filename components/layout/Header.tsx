"use client"

export default function Header() {
  return (
    <header className="h-20 px-8 flex items-center justify-between shrink-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm z-10 border-b border-transparent">
      <div className="flex items-center gap-8 flex-1">
        <div className="relative group max-w-md w-full">
          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
            <span className="material-symbols-outlined text-slate-400">
              search
            </span>
          </div>
          <input
            className="w-full h-11 bg-white dark:bg-[#18262e] border border-slate-200 dark:border-slate-700 rounded-xl pr-11 pl-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            placeholder="חיפוש פרויקטים, לקוחות, או משימות..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 mr-6">
        <button className="size-10 rounded-full bg-white dark:bg-[#18262e] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-primary transition-colors relative shadow-sm">
          <span className="absolute top-2.5 left-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#18262e]"></span>
          <span className="material-symbols-outlined text-[20px]">
            notifications
          </span>
        </button>
        <button className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors shadow-sm shadow-primary/20">
          <span className="material-symbols-outlined text-[20px]">add</span>
          פרויקט חדש
        </button>
      </div>
    </header>
  )
}

