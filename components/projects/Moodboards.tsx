"use client"

import MoodboardsHeader from "./moodboards/MoodboardsHeader"
import MoodboardsFilters from "./moodboards/MoodboardsFilters"
import MoodboardsGrid from "./moodboards/MoodboardsGrid"

interface MoodboardsProps {
  projectId: string
}

export default function Moodboards({ projectId }: MoodboardsProps) {
  return (
    <>
      <MoodboardsHeader projectId={projectId} />
      <MoodboardsFilters projectId={projectId} />
      <MoodboardsGrid projectId={projectId} />
    </>
  )
}

