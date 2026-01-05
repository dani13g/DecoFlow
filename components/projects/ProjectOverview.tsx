"use client"

import ProjectHeader from "./overview/ProjectHeader"
import ProjectStats from "./overview/ProjectStats"
import ProjectTimeline from "./overview/ProjectTimeline"
import RecentItems from "./overview/RecentItems"
import RecentFiles from "./overview/RecentFiles"
import RecentActivity from "./overview/RecentActivity"

interface ProjectOverviewProps {
  projectId: string
}

export default function ProjectOverview({ projectId }: ProjectOverviewProps) {
  return (
    <>
      <ProjectHeader projectId={projectId} />
      <ProjectStats projectId={projectId} />
      <ProjectTimeline projectId={projectId} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <RecentItems projectId={projectId} />
        </div>
        <div className="lg:col-span-1 flex flex-col gap-6">
          <RecentFiles projectId={projectId} />
          <RecentActivity projectId={projectId} />
        </div>
      </div>
    </>
  )
}

