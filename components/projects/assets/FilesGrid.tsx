"use client"

import Image from "next/image"

interface FilesGridProps {
  projectId: string
}

interface File {
  id: string
  name: string
  size: string
  uploadedAt: string
  type: "image" | "pdf" | "other"
  imageUrl?: string
  extension: string
}

const files: File[] = [
  {
    id: "1",
    name: "render_living_v2.jpg",
    size: "2.4 MB",
    uploadedAt: "לפני שעה",
    type: "image",
    extension: "JPG",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCVY9WfNdhvcHSddCCRh4bvfb2BaWD7TFDhk7JxpKXYQa5O_myVKV8Q0TwRZnhtojL1fT2t70sVpbKJDEv2uipYKbRPikkvDMX2mR8MAfwE6o1hwQTakCPTHqYjk6528BiSS9WxxH5Rl1RnCV9nH9WA4cs3HdoBfNcfWOC_24Z2tDjW23YWKIhy7bY-i_GsxZTm98SStHAp0Ar9iy0ECv9U8p860FWjNGO_n2WosMrJDIZDwmAx1w_XErqMOhZpE9Hw0j1JBgQI9U-Y",
  },
  {
    id: "2",
    name: "תוכנית_ריהוט_סופי.pdf",
    size: "850 KB",
    uploadedAt: "לפני 3 שעות",
    type: "pdf",
    extension: "PDF",
  },
  {
    id: "3",
    name: "שיש_קררה_טקסטורה.png",
    size: "4.1 MB",
    uploadedAt: "אתמול",
    type: "image",
    extension: "PNG",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChE1zb5iWL6OObFf3CFjwgWp0zYcpqkLLX1tUovAT8r6T2Lw9G6LC47SsQd6I3vLIxFSiST_GeMOssmua3OlVo9UUUYcMbQA-MMgNa7Kovdfd20Mer0diERUPOdUdvcYS3-WZvaA0HD0IYHX9tqz-XUJEnX5JSE7BUDM0NxjRpv5nLZawwqeAyic5XAs6CnRmbeRyR-d_PxgoBMG7NfpgYSmKUSgS4o0THlPRsQS9uOn5z2jBWMu_EVNyXMPigWj1hdvitSOwMejaG",
  },
  {
    id: "4",
    name: "פרקט_אלון_טבעי.jpg",
    size: "1.8 MB",
    uploadedAt: "אתמול",
    type: "image",
    extension: "JPG",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4Khqvin17HVLi_Hm5CuSm-DAQXmHx6S7oFbWU1weMvn0ToHqCqNfME1OPcJj2z9QR3O9o-yMxJwEl921iZHZqAhxorTX6JoIwmPERd3IQFugME4qlAGYfhO2Cq0yqlGbDVqsZ7SqO8ZBDqqBXvX88R2mkHOeSLjfnpNFqmV5lSUGa5zeUKSoxUuR6y0mi3yH4gkk9kwaU6aT392i1HpEfCPytBIVxh2Ne4G5sYTCUqSgeWFARuJXxuVX3MWDTSorW7X9Tmy9Ph7rm",
  },
]

export default function FilesGrid({ projectId }: FilesGridProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-[#111618] dark:text-white text-lg font-bold">קבצים אחרונים</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="group relative flex flex-col gap-2 rounded-xl bg-white dark:bg-[#18262e] p-3 border border-[#e5e7eb] dark:border-slate-700 hover:shadow-elevation-2 hover:border-primary/30 hover-lift transition-all duration-300 cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#f0f3f4] dark:bg-slate-800">
              {file.type === "image" && file.imageUrl ? (
                <>
                  <Image
                    src={file.imageUrl}
                    alt={file.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm rounded px-1.5 py-0.5 text-[10px] text-white font-medium uppercase z-10">
                    {file.extension}
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center border border-[#e5e7eb] dark:border-slate-700/50">
                  <span className="material-symbols-outlined text-red-500 text-[48px]">
                    picture_as_pdf
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-start justify-between gap-2 px-1">
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-[#111618] dark:text-white line-clamp-1">
                  {file.name}
                </p>
                <p className="text-xs text-[#617c89] dark:text-slate-400">
                  {file.size} • {file.uploadedAt}
                </p>
              </div>
              <button
                onClick={(e) => e.stopPropagation()}
                className="text-[#617c89] dark:text-slate-400 hover:text-[#111618] dark:hover:text-white transition-all duration-200 active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

