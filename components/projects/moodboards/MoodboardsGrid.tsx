"use client"

import Image from "next/image"
import Button from "@/components/ui/Button"

interface MoodboardsGridProps {
  projectId: string
}

interface Moodboard {
  id: string
  title: string
  room: string
  createdAt: string
  imageCount: number
  imageUrl: string
}

const moodboards: Moodboard[] = [
  {
    id: "1",
    title: "סלון - סגנון בוהו",
    room: "living",
    createdAt: "12/10/2023",
    imageCount: 14,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgLJOs8BShO55A_rg5T9xTtLGNeP5Elbr0D7-XuIq9uFRbanCgTJrMtUw5DY6d8dLPXbHRsigelMFHEJrJLxKeediQZ_bEDGTvDTStTGJQSounb6ZgW2vXWPTH0KlsIrtCwSE8rTG67GlD-6d3UyaKpRaPq_gi8ZKe_gK9XD7Cuulg0a-a73xKdPGFYUmK9j8BKLkF72hLkRHptp29Dyo71caR1amla_FARWR1D6hbi1HJ4MPQpOGSeK48JS7gCoclLQRbSDDVzKqV",
  },
  {
    id: "2",
    title: "מטבח כפרי",
    room: "kitchen",
    createdAt: "10/10/2023",
    imageCount: 8,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqjmgMdQafLa5uyO_CSII2j1zPg0k3umI6DMIn7BdWT6P6Sxa5W5iFN0fMV7cmLmHJ5hVVfNo101UGBJr1i3JSLUKErHb8jjOyFMJ6FVW0aoC8WsjXQDcuFlVTtgONYUKVAADyPbgENfhVxjxLcsdTfRm7AmShnvteZFabdQBylE1LlV3NG485nV-F1yHMFUU6FfT7pTD6PCWE8kFHa-YFlgZ4NyWwUZHWj2dXKUwCsNZv0BuBhTScrJJyTKs31b1MnxrDRIhZoD9O",
  },
  {
    id: "3",
    title: "חדר שינה הורים",
    room: "bedroom",
    createdAt: "08/10/2023",
    imageCount: 22,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-Fq4pHV86oHjY8s_vZoEgMcOnpBrUAVMbrEZWOd2ikPBKgafe9zb3CUY2mH_62CcGfn8LEsXwUXDy6pIC_kB9wz1_K31frmwC-iy-OR-kHpxDbqRCId9HNhVZwddlN6slUsblViPD4RaTmvJQBEzmaLVl52-luO1csuBnBmfxoPiMv3kPmiglV5TLTedFbE35Vx-9aEpolgwKli0pUfXnBjzsaEPC97D02SY25NSnkznrEB7zvGduHIZch5NI2_qHbGHoPMN-KpfQ",
  },
  {
    id: "4",
    title: "פינת אוכל",
    room: "dining",
    createdAt: "05/10/2023",
    imageCount: 6,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBOYLLGQksRZp19zRxS511pTp8CXV_2Md6_kZFEnUzd5Xru1Ymg2NZyn2QqkJCPOxGThMLL1ajqpCv9jRUkC3Xdxk2UqQNjjd4O8lIP0psMPVaxSbQB3s_PPs4B_tipEPq5Jcti8ANX5g8Mt-RU8WyHXXDybfTWSwl46T470OIf-59Ixt18n5Sqbb-qKKb4cypNTaYSGk5S_sGhxY3etxzT1nj6nMTpv2lCnLh5hhZCcGt6PJNVMZ4n0V1VSRv9HjfBIhBevLRM6yMh",
  },
  {
    id: "5",
    title: "חדר ילדים",
    room: "kids",
    createdAt: "01/10/2023",
    imageCount: 18,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0CYc4Jv6bv2uY_4ILXqFc2fUETfw2xS_83ZZCr2UbMcCwykRlM2EtAH8W8KEamMtsSfSEBF5Cy8QO0fs8NUwEoEYa4FI_tMosFPjzi2jGN47P7mMX8KWgpmNLyxKoElYGdqquPdCSV1GGxwz5t5SxTIEW0qCRBCVUPGkqkQVKyG3ksw2m5NTJ3Dy_4Ail-LMXTq2jawo8PFShZG42f0MzPx_SFyrRD0g6aBOeOpBJEcTWI8p-1spMjLydZaICrI69tK3nFi1DLeLX",
  },
  {
    id: "6",
    title: "מרפסת שמש",
    room: "balcony",
    createdAt: "28/09/2023",
    imageCount: 5,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACSZfbNVcR0Yd6O0ZhC1cBgLHCGLZ_ZtHd53JKigJQ6CVWnM5JDndtmOUHmjt0Kb6mp2iUMWjdaTRrRSmwZTudu8q8JMXxcnO5o5DpsKvzIXGtwSowxyQUqGh7m90oY6MhSm0cxGSC3AHybbsf9qmhZtzLunsJDwcdo7uwo8_bBllan1eFlhjqqN2n5K4LgoCQxTbeWQ9V1lMu3lZYkCuRIxQmzc2rd872hfZo8WNTsM49WaO4AM_knm9WTtmSlz551_SUw6KSS2Ys",
  },
]

export default function MoodboardsGrid({ projectId }: MoodboardsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {/* Add New Board Card */}
      <button className="flex flex-col gap-3 h-full min-h-[280px] p-3 rounded-xl border-2 border-dashed border-[#dbe2e6] dark:border-[#4a5568] hover:border-primary hover:bg-[#f0f9ff] dark:hover:bg-[#1f2933] transition-all duration-300 cursor-pointer items-center justify-center group text-center bg-white/50 dark:bg-white/5 hover-lift">
        <div className="size-14 rounded-full bg-white dark:bg-[#2d3748] flex items-center justify-center group-hover:bg-primary/10 shadow-sm transition-all duration-300 group-hover:scale-110">
          <span className="material-symbols-outlined text-[#617c89] group-hover:text-primary dark:text-[#94a3b8] text-[28px] transition-colors">
            add_photo_alternate
          </span>
        </div>
        <div>
          <h3 className="text-[#111618] dark:text-white text-base font-bold transition-colors group-hover:text-primary">
            הוספת לוח חדש
          </h3>
          <p className="text-[#617c89] dark:text-[#94a3b8] text-xs mt-1">
            גרור קבצים לכאן או לחץ להעלאה
          </p>
        </div>
      </button>

      {/* Moodboard Cards */}
      {moodboards.map((moodboard) => (
        <div
          key={moodboard.id}
          className="group flex flex-col gap-3 bg-white dark:bg-[#1a262d] p-3 rounded-xl border border-transparent hover:border-[#dbe2e6] dark:hover:border-[#4a5568] hover:shadow-elevation-2 hover-lift transition-all duration-300 cursor-pointer"
        >
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-800">
            <Image
              src={moodboard.imageUrl}
              alt={moodboard.title}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                }}
                className="p-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full text-[#111618] dark:text-white hover:bg-white dark:hover:bg-slate-700 shadow-sm transition-all duration-200 active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>
          </div>
          <div className="px-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-[#111618] dark:text-white text-base font-semibold leading-tight group-hover:text-primary transition-colors">
                {moodboard.title}
              </h3>
            </div>
            <p className="text-[#617c89] dark:text-[#94a3b8] text-xs font-normal">
              נוצר ב-{moodboard.createdAt} • {moodboard.imageCount} תמונות
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

