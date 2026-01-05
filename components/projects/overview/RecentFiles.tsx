"use client"

interface RecentFilesProps {
  projectId: string
}

interface File {
  id: string
  name: string
  uploadedAt: string
  type: "pdf" | "image" | "spreadsheet"
  icon: string
  color: string
  bgColor: string
  borderColor: string
}

const files: File[] = [
  {
    id: "1",
    name: "תוכנית_חשמל_v2.pdf",
    uploadedAt: "הועלה היום, 10:30",
    type: "pdf",
    icon: "picture_as_pdf",
    color: "text-red-500",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    borderColor: "border-red-100 dark:border-red-800",
  },
  {
    id: "2",
    name: "לוח_השראה_סלון.jpg",
    uploadedAt: "הועלה אתמול",
    type: "image",
    icon: "image",
    color: "text-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    borderColor: "border-blue-100 dark:border-blue-800",
  },
  {
    id: "3",
    name: "אומדן_תקציב.xlsx",
    uploadedAt: "2 ימים לפני",
    type: "spreadsheet",
    icon: "table_chart",
    color: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    borderColor: "border-green-100 dark:border-green-800",
  },
]

export default function RecentFiles({ projectId }: RecentFilesProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col">
      <div className="p-4 border-b border-[#dbe2e6] dark:border-slate-700 flex justify-between items-center bg-[#fcfdfd] dark:bg-slate-800">
        <h3 className="font-bold text-[#111618] dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">folder_open</span>
          קבצים אחרונים
        </h3>
      </div>
      <div className="p-2 flex flex-col gap-1">
        {files.map((file) => (
          <div
            key={file.id}
            className="flex items-center p-2 rounded-lg hover:bg-background-light dark:hover:bg-slate-800 cursor-pointer group"
          >
            <div
              className={`size-10 rounded ${file.bgColor} ${file.color} flex items-center justify-center border ${file.borderColor}`}
            >
              <span className="material-symbols-outlined text-xl">{file.icon}</span>
            </div>
            <div className="mr-3 flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate text-[#111618] dark:text-white">
                {file.name}
              </p>
              <p className="text-xs text-[#617c89] dark:text-slate-400">
                {file.uploadedAt}
              </p>
            </div>
            <span className="material-symbols-outlined text-[#dbe2e6] dark:text-slate-600 group-hover:text-primary">
              download
            </span>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-[#dbe2e6] dark:border-slate-700 text-center">
        <button className="text-sm text-primary font-bold flex items-center justify-center gap-1 hover:underline">
          <span className="material-symbols-outlined text-base">upload_file</span>
          העלה קובץ חדש
        </button>
      </div>
    </div>
  )
}

