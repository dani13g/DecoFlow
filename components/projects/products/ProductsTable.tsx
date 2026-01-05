"use client"

import { useState } from "react"
import Image from "next/image"
import StatusBadge from "@/components/ui/StatusBadge"

interface ProductsTableProps {
  projectId: string
}

type StatusFilter = "all" | "ordered" | "pending" | "delivered"

interface Product {
  id: string
  name: string
  sku: string
  room: string
  supplier: string
  cost: string
  status: "ordered" | "delivered" | "pending" | "draft"
  statusLabel: string
  imageUrl: string
}

const products: Product[] = [
  {
    id: "1",
    name: "ספת רביצה מודולרית",
    sku: "890-KF-22",
    room: "סלון ראשי",
    supplier: "טולמנ'ס",
    cost: "₪12,500",
    status: "ordered",
    statusLabel: "הוזמן",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnw3yUFQtxVwHESJYsf_17FfkRWgcKqZZTL4bnOv56PaVrab16ZhYOBLQ_LcEfOIvGo7TRBJk7hsgOT3TyIG5zGttKsVHlis0slc8jQQ8UvTPJTBX-f0QKIH0OssHK6Wq-isfjBK_vY4LMRzjyzJB6Zdbc0fnzr5lRCuLu4VBctRXBRBcFwzwiyi8g1wrFAXUjGziAhVE1ldyqF7mjxbUWFfmr0PlyMynPhCW5zexOT6xvhlAU7BQBhymnEtTsbkY_aCPcyOiL1DgH",
  },
  {
    id: "2",
    name: "שולחן אוכל עגול אלון",
    sku: "DK-900",
    room: "פינת אוכל",
    supplier: "ביתילי",
    cost: "₪4,200",
    status: "delivered",
    statusLabel: "נמסר",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVbp4TIIS6Qh_S7_cTvQquO6l9_dgOP7hnwPEOQ5KRTPohn-hwt5_QVVa9cSkkDAXr1SbXdsKAqJ_SA2ifkjvyO0F4-Si045IEP48v2d4yONEH4EeOM36Hd7Idg_6FY2fvWfZMB7cLKPNE57tdeJdXjVLB75ga5BaJv9DxRi1WOw1tYsx2wLWOhEhv7hwm9yHHq5L3hkxwzbtotmQPOiHH2jCnX7hHwKT0q6Vau3hPN-hAcdiHqCb51YRAj-ybzKRNT0Z-pO38gbMG",
  },
  {
    id: "3",
    name: "מנורת תלייה פליז",
    sku: "LT-450",
    room: "חדר שינה הורים",
    supplier: "תומאס תאורה",
    cost: "₪1,890",
    status: "pending",
    statusLabel: "ממתין לאישור",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhJCOejWzuX-_9dtZYxvl4VJSz98_PBxGWAsD8anKjLxx2Y-x6rkD8Q3YDNo_ym_tfAT5Fakl809D6WNkscqtRbQTL_Xu23QoHsTiD25sQSo6I31lVCeFzu0DqJGWY5U9MednIUtgPbYdnYrYuDeaeMrzTDFewD6ewQyH2ENRCgMxQBNB3SvLC16K8MVds5ZjbBqDlKkzkiD7phFIuATlx0RWkSGyY0zJn5dvTmPyayNzUHNDe0v3yOUi9MocbmeSGCeeOLENiAZyN",
  },
  {
    id: "4",
    name: "כורסת קטיפה כחולה",
    sku: "CH-202",
    room: "סלון",
    supplier: "איי די דיזיין",
    cost: "₪3,100",
    status: "ordered",
    statusLabel: "הוזמן",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYEOGGwlidujskX4JwbAvSjjZ2pYBSU1QQ9jtgeP1BOa8sKirHlxGaOBHGfkbZv5U69hPG_yZnt8fVEPNCVhZexAyVi8k_o2FxLhI1ugxAEbqbarMSAIi8lwPBdqACIo6tBxnLILAirHfun9SLyU5OE3P6ptYl6Z3_P7l4n8Xo3wl1MMmHOkwkjeWT6u0rThHkydUeLV4BDj174gI_K9T2MzEBIqqZyY7x4r19-mVxm_iG_3fjRVNeFDVMBE8O0mJE6OaLYYqmOTvX",
  },
  {
    id: "5",
    name: "שטיח צמר בז׳",
    sku: "RG-111",
    room: "חדר ילדים",
    supplier: "צמר שטיחים",
    cost: "₪2,450",
    status: "draft",
    statusLabel: "טיוטה",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD29o1o6-jgFZrFXDhSr0Xjq1tsLqIVkaqpww0unT_GtC60gGx8x-HkfrVW2biUvmDiAjA7wBTd3lroyU9YvT0npN-yW8oXxFN6EpYgelPRFRe6coJyJI61wUSwLgeeYDg7DsHZ0oAW3-DnAGn9NaYCjhyQriFHDbrOU9FgEpJcpefcLPSEJh95r_2yNUZ8jabXwIWuwtoI5a9oz4Rc4bQA2p5zkOTHeoZ7WhY9HO5IsGrMg2sxc4F7ATZvzTffdeTrZlFtZTBpvH-a",
  },
]

const statusConfig = {
  ordered: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-100 dark:border-blue-800",
  },
  delivered: {
    bg: "bg-green-50 dark:bg-green-900/20",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-100 dark:border-green-800",
  },
  pending: {
    bg: "bg-orange-50 dark:bg-orange-900/20",
    text: "text-orange-700 dark:text-orange-400",
    border: "border-orange-100 dark:border-orange-800",
  },
  draft: {
    bg: "bg-gray-100 dark:bg-gray-800",
    text: "text-gray-600 dark:text-gray-400",
    border: "border-gray-200 dark:border-gray-700",
  },
}

export default function ProductsTable({ projectId }: ProductsTableProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")

  return (
    <>
      <div className="flex flex-col lg:flex-row justify-between gap-4 bg-white dark:bg-[#18262e] p-4 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500">
              search
            </span>
            <input
              className="w-full bg-[#f8fafc] dark:bg-slate-800 border-none rounded-lg py-2.5 pr-10 pl-4 text-sm text-[#111618] dark:text-white focus:ring-2 focus:ring-primary/20 placeholder:text-gray-400 dark:placeholder:text-slate-500"
              placeholder="חיפוש לפי שם מוצר, ספק או מק״ט"
              type="text"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#f8fafc] dark:bg-slate-800 rounded-lg text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-200 border border-transparent hover:border-gray-200 dark:hover:border-slate-600 active:scale-95">
            <span className="material-symbols-outlined text-lg text-gray-500 dark:text-slate-400">
              filter_list
            </span>
            <span>סינון</span>
          </button>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <button
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all duration-200 ${
              statusFilter === "all"
                ? "bg-[#eef9fe] dark:bg-primary/10 text-primary border-primary/10 scale-105"
                : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-700 active:scale-95"
            }`}
          >
            הכל (25)
          </button>
          <button
            onClick={() => setStatusFilter("ordered")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border ${
              statusFilter === "ordered"
                ? "bg-[#eef9fe] dark:bg-primary/10 text-primary border-primary/10"
                : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-700"
            }`}
          >
            הוזמן (12)
          </button>
          <button
            onClick={() => setStatusFilter("pending")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border ${
              statusFilter === "pending"
                ? "bg-[#eef9fe] dark:bg-primary/10 text-primary border-primary/10"
                : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-700"
            }`}
          >
            ממתין (5)
          </button>
          <button
            onClick={() => setStatusFilter("delivered")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border ${
              statusFilter === "delivered"
                ? "bg-[#eef9fe] dark:bg-primary/10 text-primary border-primary/10"
                : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-700"
            }`}
          >
            נמסר (8)
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#18262e] border border-gray-200 dark:border-slate-700 rounded-xl shadow-sm overflow-hidden flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700 text-xs uppercase tracking-wider text-gray-500 dark:text-slate-400 font-semibold">
                <th className="px-6 py-4 w-16">
                  <input
                    className="rounded border-gray-300 dark:border-slate-600 text-primary focus:ring-primary/20 size-4"
                    type="checkbox"
                  />
                </th>
                <th className="px-6 py-4">מוצר</th>
                <th className="px-6 py-4">חדר</th>
                <th className="px-6 py-4">ספק</th>
                <th className="px-6 py-4">עלות</th>
                <th className="px-6 py-4">סטטוס</th>
                <th className="px-6 py-4 text-left">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-700 text-sm">
              {products.map((product) => {
                const config = statusConfig[product.status]
                return (
                  <tr
                    key={product.id}
                    className="group hover:bg-gray-50/80 dark:hover:bg-slate-800/50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4">
                      <input
                        className="rounded border-gray-300 dark:border-slate-600 text-primary focus:ring-primary/20 size-4"
                        type="checkbox"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="relative size-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#111618] dark:text-white">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-slate-400">
                            מק״ט: {product.sku}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-slate-400">
                      {product.room}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-slate-400">
                      {product.supplier}
                    </td>
                    <td className="px-6 py-4 font-medium text-[#111618] dark:text-white">
                      {product.cost}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={product.status} label={product.statusLabel} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-left">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="text-gray-400 dark:text-slate-500 hover:text-primary p-1 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 active:scale-95"
                      >
                        <span className="material-symbols-outlined text-xl">
                          more_vert
                        </span>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-gray-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between bg-gray-50 dark:bg-slate-800">
          <p className="text-sm text-gray-500 dark:text-slate-400">
            מציג <span className="font-medium text-gray-900 dark:text-white">1</span> עד{" "}
            <span className="font-medium text-gray-900 dark:text-white">5</span> מתוך{" "}
            <span className="font-medium text-gray-900 dark:text-white">25</span> תוצאות
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-600 disabled:opacity-50 text-sm transition-all duration-200 active:scale-95">
              הקודם
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-600 text-sm transition-all duration-200 active:scale-95">
              הבא
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

