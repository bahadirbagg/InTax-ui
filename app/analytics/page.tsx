"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts"

export default function AnalyticsPage() {
  const collectionData = [
    { month: "Jan", collected: 12400, pending: 3200 },
    { month: "Feb", collected: 18500, pending: 4100 },
    { month: "Mar", collected: 15200, pending: 2800 },
    { month: "Apr", collected: 21400, pending: 5600 },
    { month: "May", collected: 25000, pending: 4200 },
    { month: "Jun", collected: 28400, pending: 3100 },
  ]

  const clientDistribution = [
    { name: "Enterprise", value: 45 },
    { name: "SMB", value: 35 },
    { name: "Startup", value: 20 },
  ]
  const COLORS = ['#111827', '#6b7280', '#d1d5db']

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Analysis</h1>
          <p className="text-gray-500 text-sm mt-1">Financial overview and collection metrics.</p>
        </div>
        <Select defaultValue="6months">
          <SelectTrigger className="w-[180px] rounded-xl border-gray-200">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="1month">Last 30 Days</SelectItem>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="1year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main Chart */}
        <Card className="lg:col-span-2 rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-800">Collection Trends</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={collectionData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="collected" name="Collected" fill="#111827" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#d1d5db" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Donut Chart */}
        <Card className="rounded-3xl border-none bg-white/60 backdrop-blur-md shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-800">Revenue by Client Segment</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-80 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clientDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {clientDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#111827' }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-sm text-gray-500">Total</span>
              <span className="text-2xl font-bold text-gray-800">100%</span>
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-2 w-full justify-center">
              {clientDistribution.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-xs text-gray-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Average Invoice Value", value: "$4,250" },
          { label: "Average Days to Pay", value: "12 Days" },
          { label: "Overdue Rate", value: "8.4%" },
          { label: "Recurring Revenue", value: "$85,000/mo" },
        ].map((kpi, i) => (
          <Card key={i} className="rounded-2xl border-none bg-white/60 backdrop-blur-md shadow-sm hover:shadow-lg hover:bg-white/80 hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-5 flex flex-col justify-center items-center text-center h-full">
              <p className="text-sm text-gray-500 mb-1">{kpi.label}</p>
              <h3 className="text-2xl font-semibold text-gray-800">{kpi.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
