"use client"

import {
  Card,
  CardContent,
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
import { Download, Search, CheckCircle2, Clock, XCircle } from "lucide-react"

export default function PaymentsPage() {
  const stats = [
    { title: "Total Collected", amount: "$142,300", trend: "+12.5%", isPositive: true },
    { title: "Pending Clearance", amount: "$8,450", trend: "+2.1%", isPositive: true },
    { title: "Failed Transactions", amount: "$1,200", trend: "-4.5%", isPositive: false },
  ]

  const payments = [
    {
      id: "PAY-901",
      invoiceId: "INV-1032",
      client: "Acme Corp",
      amount: "$2,400",
      method: "Credit Card (ending 4242)",
      date: "Oct 24, 2025",
      status: "Succeeded",
    },
    {
      id: "PAY-902",
      invoiceId: "INV-1029",
      client: "Nova Ltd",
      amount: "$1,200",
      method: "Bank Transfer",
      date: "Oct 23, 2025",
      status: "Processing",
    },
    {
      id: "PAY-903",
      invoiceId: "INV-1015",
      client: "Pixel Inc",
      amount: "$850",
      method: "PayPal",
      date: "Oct 20, 2025",
      status: "Failed",
    },
    {
      id: "PAY-904",
      invoiceId: "INV-1035",
      client: "Stark Industries",
      amount: "$15,000",
      method: "Wire Transfer",
      date: "Oct 19, 2025",
      status: "Succeeded",
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Succeeded": return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "Processing": return <Clock className="h-4 w-4 text-amber-500" />
      case "Failed": return <XCircle className="h-4 w-4 text-red-500" />
      default: return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Succeeded": return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none shadow-none">Succeeded</Badge>
      case "Processing": return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none shadow-none">Processing</Badge>
      case "Failed": return <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none shadow-none">Failed</Badge>
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Accounting</h1>
          <p className="text-gray-500 text-sm mt-1">Track and manage your incoming transfers.</p>
        </div>
        <Button variant="outline" className="rounded-xl border-gray-200">
          <Download className="mr-2 h-4 w-4 text-gray-500" /> Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm hover:shadow-lg hover:bg-white/80 hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">{stat.title}</p>
              <div className="flex items-baseline gap-2 mt-2">
                <h2 className="text-3xl font-semibold text-gray-800">{stat.amount}</h2>
                <span className={`text-xs font-medium ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm overflow-hidden mt-6">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search payments by ID, Client, or Invoice..."
              className="pl-10 h-10 border-gray-200 rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300 bg-white"
            />
          </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="text-gray-500">
              <TableRow>
                <TableHead className="px-6 py-4">Transaction ID</TableHead>
                <TableHead className="px-6 py-4">Client / Invoice</TableHead>
                <TableHead className="px-6 py-4">Amount</TableHead>
                <TableHead className="px-6 py-4">Method</TableHead>
                <TableHead className="px-6 py-4">Date</TableHead>
                <TableHead className="px-6 py-4">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id} className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
                  <TableCell className="px-6 py-4 font-medium text-gray-800">
                    {payment.id}
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">{payment.client}</span>
                      <span className="text-xs text-gray-500">{payment.invoiceId}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 font-semibold text-gray-800">
                    {payment.amount}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-gray-600 text-sm">
                    {payment.method}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-gray-500 text-sm">
                    {payment.date}
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusBadge(payment.status)}
                    </div>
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
