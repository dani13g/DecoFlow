"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavItem {
  icon: string
  label: string
  href: string
}

const navItems: NavItem[] = [
  { icon: "home", label: "דף הבית", href: "/" },
  { icon: "folder_open", label: "פרויקטים", href: "/projects" },
  { icon: "people", label: "לקוחות", href: "#" },
  { icon: "assignment", label: "שאלונים", href: "#" },
  { icon: "attach_money", label: "כספים", href: "#" },
  { icon: "calendar_month", label: "יומן", href: "#" },
  { icon: "settings", label: "הגדרות", href: "#" },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-72 bg-white dark:bg-[#18262e] border-l border-slate-200 dark:border-slate-700 flex flex-col h-full shrink-0 z-20 transition-all">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-8">
          <div
            className="size-12 rounded-full bg-slate-200 dark:bg-slate-700 bg-cover bg-center shrink-0 border border-slate-100 dark:border-slate-600"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCb5-74kTeaZzYzxhU-reR8xguOuOZo7rheomuGw9gjCCvLYZ9Iy6pUB6MfTHa9z_uaL-6JBxDWfjvO_viqDRr1QDdX1kQp3naLhBTe7GhA1pwfjVzpXy26c-CahWDDISTUPeRATfngDAsENhEt2N8yy94s5mItOG3YtmrBMa-2NHYQTaj9nYpRWE2KPLNg4rfl-YFaRfbKHnRy5mYAiLkDOMLUUTonq7lgZrPeYE41rrigvnMpcNCeyiMqh0w6a3Tve4zXwi7kAwpn')",
            }}
            aria-label="Portrait of Dana the interior designer"
          />
          <div className="flex flex-col overflow-hidden">
            <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight truncate">
              דנה לוי
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal truncate">
              מעצבת פנים בכירה
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <span
                  className={`material-symbols-outlined ${
                    isActive ? "icon-filled" : ""
                  }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`text-sm ${isActive ? "font-bold" : "font-medium"}`}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-100 dark:border-slate-800">
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-sm font-medium">התנתקות</span>
        </button>
      </div>
    </aside>
  )
}

