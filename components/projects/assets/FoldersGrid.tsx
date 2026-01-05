"use client"

interface FoldersGridProps {
  projectId: string
}

interface Folder {
  id: string
  name: string
  fileCount: number
}

const folders: Folder[] = [
  { id: "1", name: "הדמיות סלון", fileCount: 12 },
  { id: "2", name: "תוכניות חשמל", fileCount: 4 },
  { id: "3", name: "השראות ומוּדבּוֹרד", fileCount: 28 },
  { id: "4", name: "חוזים וחשבוניות", fileCount: 8 },
]

export default function FoldersGrid({ projectId }: FoldersGridProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-[#111618] dark:text-white text-lg font-bold">תיקיות</h3>
        <button className="text-sm text-primary font-medium hover:underline">
          הצג הכל
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {folders.map((folder) => (
          <div
            key={folder.id}
            className="bg-white dark:bg-[#18262e] p-4 rounded-xl border border-[#e5e7eb] dark:border-slate-700 hover:shadow-md hover:border-primary/30 cursor-pointer transition-all flex flex-col gap-3 group"
          >
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-[#fbc02d] text-[32px]">
                folder
              </span>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity text-[#617c89] dark:text-slate-400 hover:text-[#111618] dark:hover:text-white">
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
            <div>
              <p className="text-[#111618] dark:text-white font-semibold text-sm truncate">
                {folder.name}
              </p>
              <p className="text-[#617c89] dark:text-slate-400 text-xs">
                {folder.fileCount} קבצים
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

