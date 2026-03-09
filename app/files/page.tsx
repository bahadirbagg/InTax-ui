"use client"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  UploadCloud,
  Search,
  MoreVertical,
  FolderLock,
  FileSpreadsheet,
  File,
  Plus
} from "lucide-react"

export default function FilesPage() {
  // Simulating an empty state for the showcase
  const files: any[] = []

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Files Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage attachments, receipts, and tax documents.</p>
        </div>
        <Button className="bg-black text-white hover:bg-gray-800 rounded-xl">
          <UploadCloud className="mr-2 h-4 w-4" /> Upload Document
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left Sidebar - Storage */}
        <Card className="rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm h-fit">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <FolderLock className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-gray-800">Storage Usage</h3>
            </div>

            <Progress value={65} className="h-2 mb-2" />
            <p className="text-sm text-gray-500 mb-6">32.5 GB of 50 GB used</p>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /> PDF Invoices</div>
                <span className="font-medium text-gray-700">18.2 GB</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Contracts</div>
                <span className="font-medium text-gray-700">8.4 GB</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> Spreadsheets</div>
                <span className="font-medium text-gray-700">4.1 GB</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-300" /> Other</div>
                <span className="font-medium text-gray-700">1.8 GB</span>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-6 rounded-xl border-gray-200">
              Upgrade Storage
            </Button>
          </CardContent>
        </Card>

        {/* Right Main Content - File List */}
        <div className="md:col-span-3 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search files by name or extension..."
              className="pl-10 h-11 border-gray-200 rounded-2xl focus-visible:ring-black bg-white shadow-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3">
            {files.length > 0 ? (
              files.map((file, i) => {
                const Icon = file.icon
                return (
                  <Card key={i} className="rounded-2xl border-none bg-white/60 backdrop-blur-md shadow-sm hover:shadow-lg hover:bg-white/80 hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${file.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800 text-sm">{file.name}</h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                            <span>{file.size}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-300" />
                            <span>Uploaded {file.date}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition rounded-lg">
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </Button>
                    </CardContent>
                  </Card>
                )
              })
            ) : (
              /* --- BEAUTIFUL EMPTY STATE --- */
              <Card className="rounded-3xl border border-dashed border-gray-200 bg-white/40 backdrop-blur-sm shadow-none mt-4">
                <CardContent className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="h-20 w-20 bg-indigo-50/50 rounded-full flex items-center justify-center mb-6 ring-8 ring-indigo-50/20 backdrop-blur-md">
                    <UploadCloud className="h-8 w-8 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No files uploaded yet</h3>
                  <p className="text-gray-500 max-w-sm mx-auto mb-8 text-sm">
                    Keep track of your receipts, contracts, and tax documents securely in one place.
                  </p>
                  <Button className="bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300 px-8 py-5 h-auto text-sm font-medium">
                    <Plus className="mr-2 h-4 w-4" /> Upload your first document
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
