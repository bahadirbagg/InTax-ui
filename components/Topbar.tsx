"use client"

import { Search, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export default function Topbar() {
  return (
    <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl px-6 py-4 shadow-xl flex justify-between items-center">
      
      <div className="relative">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search..."
          className="pl-9 bg-white/30 backdrop-blur-md border-white/40 rounded-full w-64"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-white/40 p-2 rounded-full backdrop-blur-md border border-white/30">
          <Bell size={18} />
        </div>

        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/100" />
        </Avatar>
      </div>
    </div>
  )
}
