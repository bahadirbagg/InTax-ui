"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ClientsPage() {
  const clients = [
    {
      id: "C-101",
      name: "Acme Corp",
      email: "billing@acmecorp.com",
      status: "Active",
      totalBilled: "$45,200",
      lastInvoice: "2 days ago",
      initials: "AC"
    },
    {
      id: "C-102",
      name: "Nova Ltd",
      email: "finance@novaltd.com",
      status: "Active",
      totalBilled: "$12,450",
      lastInvoice: "1 week ago",
      initials: "NL"
    },
    {
      id: "C-103",
      name: "Pixel Inc",
      email: "accounts@pixelinc.com",
      status: "Inactive",
      totalBilled: "$3,800",
      lastInvoice: "2 months ago",
      initials: "PI"
    },
    {
      id: "C-104",
      name: "Stark Industries",
      email: "tony@stark.com",
      status: "Active",
      totalBilled: "$125,000",
      lastInvoice: "Just now",
      initials: "SI"
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Company Portfolio</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your clients and their billing details.</p>
        </div>
        <Button className="bg-black text-white hover:bg-gray-800 rounded-xl">
          <Plus className="mr-2 h-4 w-4" /> New Client
        </Button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search clients..."
            className="pl-10 h-10 border-gray-200 rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300"
          />
        </div>
        <Button variant="outline" className="border-gray-200 rounded-xl max-w-fit">
          Filter
        </Button>
      </div>

      <Card className="rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-50/60">
              <TableRow>
                <TableHead className="px-6 py-4">Client</TableHead>
                <TableHead className="px-6 py-4">Status</TableHead>
                <TableHead className="px-6 py-4">Total Billed</TableHead>
                <TableHead className="px-6 py-4">Last Invoice</TableHead>
                <TableHead className="px-6 py-4 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
                  <TableCell className="px-6 py-4">
                    <div className="flexItems-center flex gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-gray-100 text-gray-600 border border-gray-200">
                          {client.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-800">{client.name}</span>
                        <span className="text-sm text-gray-500">{client.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <Badge variant="outline" className={client.status === "Active" ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-100 text-gray-700 border-gray-200"}>
                      {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4 font-medium text-gray-800">
                    {client.totalBilled}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-gray-500">
                    {client.lastInvoice}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-gray-100 rounded-lg">
                          <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 rounded-xl">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Create invoice</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
