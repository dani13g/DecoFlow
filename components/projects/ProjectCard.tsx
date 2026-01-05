"use client"

import Link from "next/link"
import Image from "next/image"
import StatusBadge from "@/components/ui/StatusBadge"
import ProgressBar from "@/components/ui/ProgressBar"

interface ProjectCardProps {
  id: string
  title: string
  client: string
  imageUrl: string
  status: "in-progress" | "planning" | "finishing" | "completed" | "archived" | "pending" | "draft"
  statusLabel: string
  progress: number
  teamMembers: string[]
  location?: string
  lastUpdated?: string
  completedDate?: string
  progressColor?: string
  showMoreButton?: boolean
  variant?: "dashboard" | "projects"
}

const statusMap: Record<string, "in-progress" | "completed" | "pending" | "archived" | "draft"> = {
  "in-progress": "in-progress",
  planning: "pending",
  finishing: "in-progress",
  completed: "completed",
  archived: "archived",
  pending: "pending",
  draft: "draft",
}

export default function ProjectCard({
  id,
  title,
  client,
  imageUrl,
  status,
  statusLabel,
  progress,
  teamMembers,
  location,
  lastUpdated,
  completedDate,
  progressColor,
  showMoreButton = false,
  variant = "projects",
}: ProjectCardProps) {
  const mappedStatus = statusMap[status] || "pending"
  const badgePosition = variant === "dashboard" ? "top-4 right-4" : "top-3 right-3"
  const progressColorMap: Record<string, "primary" | "green" | "orange" | "blue" | "gray"> = {
    "in-progress": "primary",
    planning: "blue",
    finishing: "green",
    completed: "green",
    archived: "gray",
    pending: "orange",
    draft: "gray",
  }

  return (
    <Link
      href={`/projects/${id}`}
      className="group flex flex-col bg-white dark:bg-[#18262e] border border-gray-100 dark:border-slate-700 rounded-xl overflow-hidden shadow-elevation-1 hover:shadow-elevation-2 hover-lift transition-all duration-300 hover:border-primary/30"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className={`object-cover transition-transform duration-500 ${
            variant === "projects" ? "group-hover:scale-105" : ""
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className={`absolute ${badgePosition} z-10`}>
          <StatusBadge
            status={mappedStatus}
            label={statusLabel}
            size={variant === "dashboard" ? "md" : "sm"}
          />
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1">
        <div>
          <h3
            className={`text-lg font-bold text-[#111618] dark:text-white mb-1 ${
              variant === "projects" ? "group-hover:text-primary transition-colors" : ""
            }`}
          >
            {title}
          </h3>
          <p className="text-sm text-[#617c89] dark:text-slate-400">
            {location ? `${client} • ${location}` : `לקוח: ${client}`}
          </p>
        </div>

        <div className="mt-auto">
          <ProgressBar
            value={progress}
            color={progressColorMap[status] || "primary"}
            showLabel={true}
            size="md"
            animated={true}
          />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-slate-700 mt-2">
          <div className="flex -space-x-2 space-x-reverse overflow-hidden">
            {teamMembers.slice(0, 2).map((member, idx) => (
              variant === "dashboard" ? (
                <div
                  key={idx}
                  className="size-8 rounded-full border-2 border-white dark:border-[#18262e] bg-slate-200 bg-cover"
                  style={{ backgroundImage: `url('${member}')` }}
                  aria-label="Team member portrait"
                />
              ) : (
                <img
                  key={idx}
                  className="inline-block size-6 rounded-full ring-2 ring-white dark:ring-[#18262e]"
                  src={member}
                  alt="Team member portrait"
                />
              )
            ))}
            {teamMembers.length > 2 && (
              <div
                className={`${
                  variant === "dashboard" ? "size-8" : "size-6"
                } rounded-full ring-2 ring-white dark:ring-[#18262e] bg-gray-200 dark:bg-slate-600 ${
                  variant === "dashboard" ? "text-xs" : "text-[10px]"
                } flex items-center justify-center font-bold text-gray-600 dark:text-slate-300`}
              >
                +{teamMembers.length - 2}
              </div>
            )}
          </div>
          {showMoreButton ? (
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
              className="text-slate-400 hover:text-primary transition-all duration-200 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95"
            >
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          ) : lastUpdated || completedDate ? (
            <span className="text-xs text-gray-400 dark:text-slate-500 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">
                {completedDate ? "event" : "schedule"}
              </span>
              {completedDate || lastUpdated}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  )
}
