import Sidebar from "@/components/layout/Sidebar"
import ProjectsFilter from "@/components/projects/ProjectsFilter"
import ProjectsGrid from "@/components/projects/ProjectsGrid"
import Button from "@/components/ui/Button"

export default function ProjectsPage() {
  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-background-light">
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <h1 className="text-[#111618] text-3xl font-bold tracking-tight">
                פרויקטים
              </h1>
              <Button variant="primary" size="lg">
                <span className="material-symbols-outlined">add</span>
                <span>צור פרויקט חדש</span>
              </Button>
            </div>

            <ProjectsFilter />

            <ProjectsGrid />
          </div>
        </div>
      </main>
    </div>
  )
}

