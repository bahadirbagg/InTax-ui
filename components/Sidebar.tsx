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
} from "lucide-react"

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Invoices", href: "/invoices", icon: FileText },
    { name: "Clients", href: "/clients", icon: Users },
    { name: "Payments", href: "/payments", icon: CreditCard },
    { name: "Analytics", href: "/analytics", icon: LineChart },
    { name: "Files", href: "/files", icon: Folder },
    { name: "Reports", href: "/reports", icon: BarChart3 },
  ]

  return (
    <div className="w-64 bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl shadow-xl p-6">
      <h2 className="text-xl font-semibold mb-8">Celoxis</h2>

      <div className="space-y-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-xl transition ${active
                  ? "bg-black text-white shadow-md"
                  : "hover:bg-white/50"
                }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
