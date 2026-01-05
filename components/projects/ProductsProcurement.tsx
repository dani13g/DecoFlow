"use client"

import ProductsStats from "./products/ProductsStats"
import ProductsTable from "./products/ProductsTable"

interface ProductsProcurementProps {
  projectId: string
}

export default function ProductsProcurement({
  projectId,
}: ProductsProcurementProps) {
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h2 className="text-[#111618] dark:text-white text-2xl font-bold leading-tight tracking-tight mb-1">
            ניהול רכש
          </h2>
          <p className="text-[#617c89] dark:text-slate-400 text-base">
            ניהול ומעקב אחר פריטי ריהוט, תאורה ואביזרים לפרויקט
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#18262e] border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 shadow-sm transition-all">
            <span className="material-symbols-outlined text-lg">download</span>
            <span>ייצוא דוח</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary rounded-lg text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-all hover:shadow-md">
            <span className="material-symbols-outlined text-lg">add</span>
            <span>הוסף מוצר חדש</span>
          </button>
        </div>
      </div>

      <ProductsStats projectId={projectId} />

      <ProductsTable projectId={projectId} />
    </div>
  )
}

