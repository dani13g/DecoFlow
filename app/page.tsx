import Sidebar from "@/components/layout/Sidebar"
import Header from "@/components/layout/Header"
import StatsCards from "@/components/dashboard/StatsCards"
import ProjectsGrid from "@/components/dashboard/ProjectsGrid"
import TasksSection from "@/components/dashboard/TasksSection"
import MeetingsSection from "@/components/dashboard/MeetingsSection"

export default function Home() {
  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header />
        <div className="flex-1 overflow-y-auto p-8 pt-2">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                בוקר טוב, דנה <span className="text-2xl">👋</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-base">
                הנה סקירה מהירה של הפרויקטים והמשימות שלך להיום
              </p>
            </div>
            <div className="text-slate-400 dark:text-slate-500 text-sm font-medium bg-white dark:bg-[#18262e] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
              יום שלישי, 24 באוקטובר 2023
            </div>
          </div>

          <StatsCards />

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              פרויקטים בטיפול
            </h2>
            <a
              className="text-primary hover:text-primary/80 text-sm font-semibold flex items-center gap-1 group"
              href="/projects"
            >
              לכל הפרויקטים
              <span className="material-symbols-outlined text-[18px] rotate-180 group-hover:-translate-x-1 transition-transform">
                arrow_right_alt
              </span>
            </a>
          </div>

          <ProjectsGrid />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <TasksSection />
            <MeetingsSection />
          </div>
        </div>
      </main>
    </div>
  )
}

