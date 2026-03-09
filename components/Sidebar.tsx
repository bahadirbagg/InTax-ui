"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Folder,
  BarChart3,
  FileText,
  Users,
  CreditCard,
  LineChart,
  Settings,
  ShoppingCart,
} from "lucide-react"

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Files Management", href: "/files", icon: Folder },
    { name: "Company Portfolio", href: "/clients", icon: Users },
    { name: "Invoices", href: "/invoices", icon: FileText },
    { name: "Purchases", href: "/purchases", icon: ShoppingCart },
    { name: "Accounting", href: "/payments", icon: CreditCard },
    { name: "Analysis", href: "/analytics", icon: LineChart },
    { name: "Reporting", href: "/reports", icon: BarChart3 },
  ]

  const bottomItems = [
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  return (
    <div className="w-72 bg-white/60 backdrop-blur-3xl border border-white/80 rounded-[2rem] shadow-[10px_10px_40px_rgba(0,0,0,0.06),-10px_-10px_40px_rgba(255,255,255,0.8)] flex flex-col pt-8 pb-6 px-4 z-10 relative">
      <div className="flex items-center gap-2 px-4 mb-10">
        <div className="w-6 h-6 rounded bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
        <h2 className="text-xl font-semibold tracking-tight text-gray-800">AuraFinance</h2>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between p-3.5 rounded-2xl transition-all duration-300 font-medium ${active
                ? "bg-white text-gray-900 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white"
                : "text-gray-500 hover:bg-white/40 hover:text-gray-800"
                }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={active ? "text-gray-900" : "text-gray-400"} />
                <span className="text-sm">{item.name}</span>
              </div>
              {active && (
                <div className="w-6 h-6 rounded-full bg-gray-50/80 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  {/* Optional indicator inside */}
                </div>
              )}
            </Link>
          )
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-gray-200/50 space-y-2 px-2">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 text-sm font-medium ${active
                ? "bg-white text-gray-900 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white"
                : "text-gray-500 hover:bg-white/40 hover:text-gray-800"
                }`}
            >
              <Icon size={18} className={active ? "text-gray-900" : "text-gray-400"} />
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}  
