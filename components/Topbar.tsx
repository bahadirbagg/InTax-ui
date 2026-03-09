"use client"

import { Search, Bell, Bookmark, Filter, MessageSquare, Check, CircleUser } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export default function Topbar() {
  return (
    <div className="flex justify-between items-center py-2 px-1 mb-2">

      {/* Search / Left Actions */}
      <div className="flex items-center gap-4">
        <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl px-4 py-2 flex items-center gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.02)] w-80 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-200 transition-all group">
          <Search className="w-4 h-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <Input
            placeholder="Search anywhere..."
            className="border-none bg-transparent shadow-none h-auto p-0 focus-visible:ring-0 text-sm placeholder:text-gray-400 font-medium"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-white/40 backdrop-blur-md border border-white/60 rounded-full p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <button className="p-2 rounded-full hover:bg-white/60 text-gray-500 transition">
            <MessageSquare size={16} />
          </button>
          <button className="p-2 rounded-full hover:bg-white/60 text-gray-500 transition">
            <Bookmark size={16} />
          </button>

          {/* Notifications Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 rounded-full hover:bg-white/60 text-gray-500 transition relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50">
                <Bell size={16} />
                {/* Active Notification Dot */}
                <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[320px] bg-white/90 backdrop-blur-2xl border border-white/50 shadow-2xl rounded-2xl p-0 mt-2">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-none">2 New</Badge>
              </div>
              <div className="overflow-y-auto max-h-[300px] p-2 space-y-1">
                <DropdownMenuItem className="p-3 rounded-xl cursor-pointer focus:bg-gray-50 transition-colors flex gap-3 items-start">
                  <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={14} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-gray-900">Payment Received</p>
                    <p className="text-xs text-gray-500 line-clamp-2">Invoice #INV-1032 for $2,400 has been paid by Acme Corp.</p>
                    <p className="text-[10px] text-gray-400 font-medium">10 mins ago</p>
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem className="p-3 rounded-xl cursor-pointer focus:bg-gray-50 transition-colors flex gap-3 items-start relative">
                  {/* Unread dot */}
                  <span className="absolute left-1.5 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                  <div className="h-8 w-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5 ml-1">
                    <CircleUser size={14} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-gray-900">New Client Added</p>
                    <p className="text-xs text-gray-500 line-clamp-2">Sarah Jenkins accepted your invitation to collaborate.</p>
                    <p className="text-[10px] text-gray-400 font-medium">1 hour ago</p>
                  </div>
                </DropdownMenuItem>
              </div>
              <div className="p-2 border-t border-gray-100">
                <button className="w-full text-center text-xs font-medium text-indigo-600 hover:text-indigo-700 p-2 rounded-lg hover:bg-indigo-50 transition-colors">
                  Mark all as read
                </button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-2 ring-transparent hover:ring-indigo-100 transition-all cursor-pointer">
          <AvatarImage src="https://i.pravatar.cc/100" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}
