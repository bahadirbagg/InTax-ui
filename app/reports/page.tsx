"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Send, Filter, Calendar } from "lucide-react"

export default function ReportsPage() {
  const reports = [
    {
      title: "Monthly Revenue Summary",
      description: "Detailed breakdown of collected payments, pending invoices, and overdue amounts for October 2025.",
      date: "Generated 2 days ago",
      type: "PDF"
    },
    {
      title: "Client Aging Report",
      description: "Analysis of outstanding balances categorized by 30/60/90+ days past due.",
      date: "Generated 1 week ago",
      type: "Excel"
    },
    {
      title: "Tax Liabilities (Q3 2025)",
      description: "Calculated sales tax and VAT collected from all completed transactions in Q3.",
      date: "Generated Oct 1, 2025",
      type: "PDF"
    },
    {
      title: "Project Profitability",
      description: "Comparison of billed hours versus fixed-price contract revenues.",
      date: "Generated Sep 15, 2025",
      type: "PDF"
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Reporting</h1>
          <p className="text-gray-500 text-sm mt-1">Generate and export financial reports.</p>
        </div>
        <Button className="bg-black text-white hover:bg-gray-800 rounded-xl">
          <Calendar className="mr-2 h-4 w-4" /> Schedule Report
        </Button>
      </div>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white/60 backdrop-blur-md">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-semibold text-gray-800 px-2 lg:text-lg">Available Reports</h2>
          <Button variant="outline" size="sm" className="rounded-lg h-8 border-gray-200">
            <Filter className="mr-2 h-3 w-3" /> Filter
          </Button>
        </div>

        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {reports.map((report, i) => (
              <div key={i} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/80 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl shrink-0 ${report.type === 'PDF' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-base">{report.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 max-w-2xl">{report.description}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs font-medium text-gray-400">
                      <span>{report.date}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span className="px-2 py-0.5 rounded-full border border-gray-200 bg-white">
                        {report.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-start md:self-center">
                  <Button variant="outline" className="rounded-xl border-gray-200 h-9 px-3">
                    <Send className="h-4 w-4 mr-2 text-gray-500" /> Send
                  </Button>
                  <Button className="rounded-xl bg-black text-white hover:bg-gray-800 h-9 px-3">
                    <Download className="h-4 w-4 mr-2" /> Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
