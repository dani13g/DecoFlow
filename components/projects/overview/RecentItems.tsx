"use client"

import Image from "next/image"
import StatusBadge from "@/components/ui/StatusBadge"
import Button from "@/components/ui/Button"

interface RecentItemsProps {
  projectId: string
}

interface Item {
  id: string
  name: string
  location: string
  supplier: string
  price: string
  paymentStatus: string
  status: "ordered" | "pending" | "delivered"
  statusLabel: string
  imageUrl: string
}

const items: Item[] = [
  {
    id: "1",
    name: "ספה פינתית מודולרית",
    location: "סלון ראשי",
    supplier: "טולמנ'ס",
    price: "₪12,500",
    paymentStatus: "שולם במלואו",
    status: "ordered",
    statusLabel: "הוזמן",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCW477HMkmIqEV3w2P60wNFfB5HizvLkpV2drlCMGR0AKihIrG03UdzEIqBz-VwXRSVmSpF6SghTH0wnt_NsB88avPO7ee7sVtOLnFfwPNnSuVDCFLKidYktkSdgiTs9BCOqekvPWorFqx7XqOXrNxH-R4cLi1pWDykQf4DRwEhnVaPvp3IE0mK1EFlG2MrMWw_G8HruivC8WU1jEkwFRqJqHXz3lVeUJl56Q68rhNU1Xyynsamzsg9z0AXIACqu8Sw99Y5h8IZ8FRX",
  },
  {
    id: "2",
    name: "שולחן פינת אוכל",
    location: "פינת אוכל",
    supplier: "נגרות אישית",
    price: "₪8,200",
    paymentStatus: "ממתין לתשלום",
    status: "pending",
    statusLabel: "באישור",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWkYPouZ09oUtrfSFI-4DRW7Lud7tlD3jWqhDCwkZNauASF-UoFwKgE-mWqou-bkEUyZytazBQrnLNiCd8jQx-BSOLAeTn8eWmhRrZCH9lZ8XqEPBoQyV_OMRln1TW1RC8y076OmfymwSViCRHjsdw_93yUR96YotJ4les-ErP8kq9dyDSNAETGGJY2m8mICuOkSuI9yojJe0wbIKhdc-dAxEd5TrNAY5NUpNIRBR-Bc2wW0WIVx5shGZ9ser3V0HJujW4Pw_uucTc",
  },
  {
    id: "3",
    name: "נברשת תלויה",
    location: "סלון",
    supplier: "מחסני תאורה",
    price: "₪2,400",
    paymentStatus: "שולם במלואו",
    status: "delivered",
    statusLabel: "סופק",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-sTBLiedWawaJDxOIohy4tGFYe9-oQB9p1075wBJY9Rae5PcFyf9SFlHc0MuofFmn9kCxncd2PG_5OsqD9LaE6vBhEXMDasPsA1wtD0GR_vry2qrG3Jo4AneCf1LV4KvE4jAhlVdBaMH_veTRbT4MWlpZH4Rac3nlf2GMRfGPfNGvN9kxI62AIxVGnw6VoD5LGHmZ11HrykFW2q28wdNGJPeX2NqL1U2Bhj37_Cc125auGae03X-b70KTviTKvcopvGmHGTuIszZK",
  },
]


export default function RecentItems({ projectId }: RecentItemsProps) {
  return (
    <div className="bg-white dark:bg-[#18262e] rounded-xl border border-[#dbe2e6] dark:border-slate-700 shadow-sm flex flex-col">
      <div className="p-4 border-b border-[#dbe2e6] dark:border-slate-700 flex justify-between items-center bg-[#fcfdfd] dark:bg-slate-800">
        <h3 className="font-bold text-[#111618] dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">shopping_bag</span>
          פריטים וריהוט אחרונים
        </h3>
        <Button variant="ghost" size="sm">
          <span className="material-symbols-outlined text-sm">add</span>
          הוסף פריט
        </Button>
      </div>
      <div className="p-0">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`flex items-center p-4 ${
              idx < items.length - 1
                ? "border-b border-[#f0f3f4] dark:border-slate-700"
                : ""
            } hover:bg-[#fcfdfd] dark:hover:bg-slate-800 transition-colors duration-200 group`}
          >
            <div className="relative size-14 rounded-lg overflow-hidden border border-[#dbe2e6] dark:border-slate-700 bg-gray-100 dark:bg-slate-800">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="mr-4 flex-1">
              <p className="font-bold text-[#111618] dark:text-white text-sm">
                {item.name}
              </p>
              <p className="text-xs text-[#617c89] dark:text-slate-400">
                {item.location} | {item.supplier}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-left hidden sm:block">
                <p className="font-bold text-[#111618] dark:text-white text-sm">
                  {item.price}
                </p>
                <p className="text-[10px] text-[#617c89] dark:text-slate-400">
                  {item.paymentStatus}
                </p>
              </div>
              <StatusBadge status={item.status} label={item.statusLabel} size="sm" />
              <button
                onClick={(e) => e.stopPropagation()}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#f0f3f4] dark:hover:bg-slate-700 rounded text-[#617c89] dark:text-slate-400 transition-all duration-200 active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">more_vert</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-[#dbe2e6] dark:border-slate-700 text-center">
        <button className="text-sm text-[#617c89] dark:text-slate-400 font-medium hover:text-primary transition-colors duration-200 active:scale-95">
          צפה בכל 50 הפריטים
        </button>
      </div>
    </div>
  )
}

