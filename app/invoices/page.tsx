"use client"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5100 },
  { month: "Mar", revenue: 6800 },
  { month: "Apr", revenue: 5600 },
  { month: "May", revenue: 7400 },
]

const statusData = [
  { name: "Paid", value: 24 },
  { name: "Pending", value: 8 },
  { name: "Overdue", value: 4 },
]

export default function InvoicesPage() {
  return (
    <div className="space-y-8">

      <h1 className="text-2xl font-semibold text-gray-800">
        Invoices Overview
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
            className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 transition-all duration-300 hover:bg-white hover:shadow-xl"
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
        <div className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 h-80 transition-all duration-300 hover:bg-white hover:shadow-xl">
          <h3 className="font-medium text-gray-700 mb-4">
            Revenue Trend
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid stroke="#edf0f3" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#000"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 h-80 transition-all duration-300 hover:bg-white hover:shadow-xl">
          <h3 className="font-medium text-gray-700 mb-4">
            Invoice Status
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusData}>
              <CartesianGrid stroke="#edf0f3" vertical={false} />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="value" fill="#000" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-gradient-to-b from-[#f7f8fa] to-[#f1f3f6] border border-[#e5e9ef] rounded-2xl p-6 transition-all duration-300 hover:bg-white hover:shadow-xl">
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
            <tr className="hover:bg-white/60 transition">
              <td className="py-4">#INV-1032</td>
              <td>Acme Corp</td>
              <td>$2,400</td>
              <td>12 Jun 2025</td>
              <td>
                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                  Paid
                </span>
              </td>
            </tr>

            <tr className="hover:bg-white/60 transition">
              <td className="py-4">#INV-1033</td>
              <td>Nova Ltd</td>
              <td>$1,200</td>
              <td>18 Jun 2025</td>
              <td>
                <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
                  Pending
                </span>
              </td>
            </tr>

            <tr className="hover:bg-white/60 transition">
              <td className="py-4">#INV-1034</td>
              <td>Pixel Inc</td>
              <td>$850</td>
              <td>05 Jun 2025</td>
              <td>
                <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
                  Overdue
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  )
}
