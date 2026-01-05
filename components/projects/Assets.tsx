"use client"

import { useState } from "react"
import AssetsToolbar from "./assets/AssetsToolbar"
import UploadArea from "./assets/UploadArea"
import FoldersGrid from "./assets/FoldersGrid"
import FilesGrid from "./assets/FilesGrid"

interface AssetsProps {
  projectId: string
}

export default function Assets({ projectId }: AssetsProps) {
  return (
    <>
      <AssetsToolbar projectId={projectId} />
      <UploadArea projectId={projectId} />
      <FoldersGrid projectId={projectId} />
      <FilesGrid projectId={projectId} />
    </>
  )
}

