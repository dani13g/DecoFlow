"use client"

import { useState } from "react"
import Sidebar from "@/components/layout/Sidebar"
import ProjectTabs, { type Tab } from "@/components/projects/ProjectTabs"
import ProjectOverview from "@/components/projects/ProjectOverview"
import ProductsProcurement from "@/components/projects/ProductsProcurement"
import Assets from "@/components/projects/Assets"
import Moodboards from "@/components/projects/Moodboards"

interface ProjectPageProps {
  params: {
    id: string
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>("overview")

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="bg-white dark:bg-[#18262e] border-b border-[#dbe2e6] dark:border-slate-700 flex-shrink-0 z-10">
          <ProjectTabs
            projectId={params.id}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </header>

        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark">
          {activeTab === "assets" ? (
            <div className="p-6 md:p-8 max-w-6xl mx-auto flex flex-col gap-8 pb-10">
              <Assets projectId={params.id} />
            </div>
          ) : activeTab === "moodboards" ? (
            <div className="p-8 max-w-[1600px] mx-auto w-full">
              <Moodboards projectId={params.id} />
            </div>
          ) : (
            <div className="p-6 md:p-8 max-w-[1400px] mx-auto flex flex-col gap-6">
              {activeTab === "overview" && (
                <div className="flex flex-col gap-8">
                  <ProjectOverview projectId={params.id} />
                </div>
              )}
              {activeTab === "products" && (
                <ProductsProcurement projectId={params.id} />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

