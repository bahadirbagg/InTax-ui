"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Download, Filter, Plus, ArrowUpRight, ArrowDownRight, FileText, CheckCircle, Clock, Search, MoreHorizontal, Mail, BellRing } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Badge } from "@/components/ui/badge"

const revenueData = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5100 },
  { month: "Mar", revenue: 6800 },
  { month: "Apr", revenue: 5600 },
  { month: "May", revenue: 7400 },
]

const revenueConfig = {
  revenue: {
    label: "Revenue",
    color: "#111827", // gray-900
  },
} satisfies ChartConfig

const statusData = [
  { name: "Paid", value: 24, fill: "var(--color-paid)" },
  { name: "Pending", value: 8, fill: "var(--color-pending)" },
  { name: "Overdue", value: 4, fill: "var(--color-overdue)" },
]

const statusConfig = {
  value: {
    label: "Count",
  },
  paid: {
    label: "Paid",
    color: "#16a34a", // green-600
  },
  pending: {
    label: "Pending",
    color: "#ca8a04", // yellow-600
  },
  overdue: {
    label: "Overdue",
    color: "#dc2626", // red-600
  },
} satisfies ChartConfig

function StatusBadge({ status }: { status: string }) {
  const getBadgeStyle = () => {
    switch (status) {
      case "Paid":
        return "bg-green-100/80 text-green-700 hover:bg-green-200 border-green-200/50"
      case "Pending":
        return "bg-yellow-100/80 text-yellow-700 hover:bg-yellow-200 border-yellow-200/50"
      case "Overdue":
        return "bg-red-100/80 text-red-700 hover:bg-red-200 border-red-200/50"
      case "Draft":
        return "bg-gray-100/80 text-gray-700 hover:bg-gray-200 border-gray-200/50"
      default:
        return "bg-gray-100/80 text-gray-700"
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none">
        <Badge className={`cursor-pointer transition-all duration-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex-shrink-0 whitespace-nowrap ${getBadgeStyle()}`}>
          {status} <span className="ml-1.5 opacity-50 text-[10px]">▼</span>
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48 bg-white/95 backdrop-blur-xl border border-gray-100 shadow-xl rounded-xl p-1.5 z-50">
        {status !== "Paid" && (
          <DropdownMenuItem className="text-sm rounded-lg cursor-pointer focus:bg-gray-50 text-gray-700 flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            Mark as Paid
          </DropdownMenuItem>
        )}
        {(status === "Pending" || status === "Overdue") && (
          <DropdownMenuItem className="text-sm rounded-lg cursor-pointer focus:bg-gray-50 text-gray-700 flex items-center gap-2">
            <BellRing className="h-4 w-4 text-orange-500" />
            Send Reminder
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className="text-sm rounded-lg cursor-pointer focus:bg-gray-50 text-gray-700 flex items-center gap-2">
          <Mail className="h-4 w-4 text-blue-500" />
          Email to Client
        </DropdownMenuItem>
        <DropdownMenuItem className="text-sm rounded-lg cursor-pointer focus:bg-gray-50 text-gray-700 flex items-center gap-2">
          <Clock className="h-4 w-4 text-gray-400" />
          View History
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function InvoicesPage() {
  return (
    <div className="space-y-8">

      <h1 className="text-2xl font-semibold text-gray-800">
        Invoices
      </h1>

      {/* KPI CARDS */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { title: "Total Invoices", value: "36" },
          { title: "Total Revenue", value: "$28,400" },
          { title: "Pending Amount", value: "$4,200" },
          { title: "Overdue Amount", value: "$1,150" },
        ].map((card, i) => (
          <div
            key={i}
            className="bg-white/60 backdrop-blur-md border-none rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-lg hover:bg-white/80 hover:-translate-y-1"
          >
            <p className="text-sm text-gray-500">{card.title}</p>
            <h2 className="text-2xl font-semibold mt-3 text-gray-800">
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-2 gap-6">

        {/* Revenue Trend */}
        <div className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 h-80 transition-all duration-300 hover:bg-white hover:shadow-xl flex flex-col">
          <h3 className="font-medium text-gray-700 mb-4">
            Revenue Trend
          </h3>

          <div className="flex-1 w-full relative">
            <ChartContainer config={revenueConfig} className="absolute inset-0 h-full w-full">
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#edf0f3" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-revenue)", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ChartContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 h-80 transition-all duration-300 hover:bg-white hover:shadow-xl flex flex-col">
          <h3 className="font-medium text-gray-700 mb-4">
            Invoice Status
          </h3>

          <div className="flex-1 w-full relative">
            <ChartContainer config={statusConfig} className="absolute inset-0 h-full w-full">
              <BarChart data={statusData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#edf0f3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  stroke="#9ca3af"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </div>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white/60 backdrop-blur-md border-none rounded-2xl p-6 transition-all duration-300 shadow-sm overflow-hidden">
        <h3 className="font-medium text-gray-700 mb-6">
          Recent Invoices
        </h3>

        <table className="w-full text-sm">
          <thead className="text-gray-400 text-xs uppercase tracking-wide border-b border-[#e5e9ef]">
            <tr>
              <th className="text-left py-3">Invoice</th>
              <th className="text-left">Client</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Due Date</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#e5e9ef] text-gray-700">
            <tr className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
              <td className="py-4">#INV-1032</td>
              <td>Acme Corp</td>
              <td>$2,400</td>
              <td>12 Jun 2025</td>
              <td>
                <StatusBadge status="Paid" />
              </td>
            </tr>

            <tr className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
              <td className="py-4">#INV-1033</td>
              <td>Nova Ltd</td>
              <td>$1,200</td>
              <td>18 Jun 2025</td>
              <td>
                <StatusBadge status="Pending" />
              </td>
            </tr>

            <tr className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
              <td className="py-4">#INV-1034</td>
              <td>Pixel Inc</td>
              <td>$850</td>
              <td>05 Jun 2025</td>
              <td>
                <StatusBadge status="Overdue" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  )
}
