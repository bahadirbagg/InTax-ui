"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bell, Mail, Plus } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-200 to-slate-300 p-8">
      
      {/* NAVBAR */}
      <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl px-8 py-5 shadow-xl flex justify-between items-center mb-10">
        
        <div className="flex gap-8 text-sm font-medium text-muted-foreground">
          <span className="hover:text-black cursor-pointer">Relationship</span>
          <span className="hover:text-black cursor-pointer">Opportunities</span>
          <span className="hover:text-black cursor-pointer">Leads</span>
          <span className="hover:text-black cursor-pointer">Calendar</span>

          <span className="bg-black text-white px-6 py-2 rounded-full">
            Cases
          </span>

          <span className="hover:text-black cursor-pointer">Reports</span>
          <span className="hover:text-black cursor-pointer">Quotes</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-9 bg-white/30 backdrop-blur-md border-white/40 rounded-full w-48"
            />
          </div>

          <div className="bg-white/40 p-2 rounded-full backdrop-blur-md border border-white/30">
            <Mail size={18} />
          </div>
          <div className="bg-white/40 p-2 rounded-full backdrop-blur-md border border-white/30">
            <Bell size={18} />
          </div>

          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/100" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* AVATAR GROUP */}
      <div className="flex -space-x-4 mb-10">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Avatar key={i} className="border-4 border-white shadow-md">
            <AvatarImage src={`https://i.pravatar.cc/150?img=${i}`} />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        ))}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-3 gap-8">
        
        {/* LEFT COLUMN */}
        <Card className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl shadow-xl">
          <CardHeader>
            <CardTitle>Issue Identification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {["Category", "Severity", "Impact"].map((item) => (
              <div
                key={item}
                className="flex justify-between items-center bg-white/50 p-4 rounded-2xl"
              >
                <div>
                  <p className="font-medium">Identify Issue</p>
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">
                  Done
                </Badge>
              </div>
            ))}

            <div className="bg-white/50 p-4 rounded-2xl">
              <p className="font-medium">Allocate to Resolution Team</p>
            </div>

            <div className="bg-white/50 p-4 rounded-2xl">
              <p className="font-medium">Advise Customer of Resolution Estimate</p>
            </div>
          </CardContent>
        </Card>

        {/* MIDDLE COLUMN */}
        <Card className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl shadow-xl">
          <CardHeader>
            <CardTitle>Technical Resolution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-white/50 p-4 rounded-2xl">
              <p className="font-medium">Identify Dependencies</p>
            </div>

            <div className="bg-white/50 p-4 rounded-2xl">
              <p className="font-medium">Identify Resolution</p>
            </div>

            <div className="bg-white/50 p-4 rounded-2xl flex justify-between">
              <p className="font-medium">Estimate Resolution Time</p>
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/150?img=8" />
              </Avatar>
            </div>

            <div className="bg-white/50 p-4 rounded-2xl flex justify-between">
              <p className="font-medium">Advise Customer of Resolution</p>
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/150?img=9" />
              </Avatar>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT COLUMN */}
        <Card className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl shadow-xl">
          <CardHeader className="flex justify-between items-center">
            <CardTitle>New Tasks</CardTitle>
            <Button size="icon" className="rounded-full">
              <Plus size={16} />
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            
            {[
              "Request Processing",
              "Problem Resolution",
              "Customer Communication",
              "Testing & Verification",
              "Customer Notification",
              "Customer Satisfaction",
            ].map((task, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl text-center font-medium ${
                  i === 0
                    ? "bg-black text-white shadow-xl"
                    : "bg-white/50 backdrop-blur-md"
                }`}
              >
                {task}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
