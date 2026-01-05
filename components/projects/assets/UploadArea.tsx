"use client"

interface UploadAreaProps {
  projectId: string
}

export default function UploadArea({ projectId }: UploadAreaProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl p-8 border border-dashed border-[#cbd5e1] dark:border-slate-700 flex flex-col items-center justify-center gap-4 text-center hover:border-primary/50 hover:bg-[#f8fcfd] dark:hover:bg-slate-800/50 transition-all cursor-pointer group">
      <div className="size-16 rounded-full bg-[#f0f3f4] dark:bg-slate-800 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
        <span className="material-symbols-outlined text-[#617c89] dark:text-slate-400 text-[32px] group-hover:text-primary transition-colors">
          upload_file
        </span>
      </div>
      <div>
        <h3 className="text-[#111618] dark:text-white text-lg font-bold mb-1">
          אזור העלאה
        </h3>
        <p className="text-[#617c89] dark:text-slate-400 text-sm">
          גרור קבצים לכאן או לחץ כדי לבחור מהמחשב
        </p>
      </div>
    </div>
  )
}

