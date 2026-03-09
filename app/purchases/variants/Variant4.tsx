"use client"

import { useState } from "react"
import {
    ChevronRight,
    Search,
    Plus,
    Filter,
    Settings2,
    Calendar,
    ArrowUpDown,
    Eye,
    MoreHorizontal,
    FileDown,
    TrendingUp,
    TrendingDown,
    Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// ── Circular donut progress ──────────────────────────────────────────────────
function DonutRing({
    value,
    max,
    color = "#FFC700",
    trackColor = "#F0F2F5",
    size = 56,
}: {
    value: number
    max: number
    color?: string
    trackColor?: string
    size?: number
}) {
    const r = (size - 8) / 2
    const circ = 2 * Math.PI * r
    const pct = max === 0 ? 0 : (value / max) * circ

    return (
        <svg width={size} height={size} className="-rotate-90">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={6} strokeLinecap="round" />
            <circle
                cx={size / 2} cy={size / 2} r={r} fill="none"
                stroke={color} strokeWidth={6}
                strokeDasharray={circ} strokeDashoffset={circ - pct}
                strokeLinecap="round"
            />
        </svg>
    )
}

// ── Slim progress bar ────────────────────────────────────────────────────────
function ProgressBar({ value, max, color = "#FFC700", trackColor = "#F0F2F5" }: {
    value: number; max: number; color?: string; trackColor?: string
}) {
    const pct = max === 0 ? 0 : Math.round((value / max) * 100)
    return (
        <div className="h-1.5 rounded-full mt-2" style={{ backgroundColor: trackColor }}>
            <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${pct}%`, backgroundColor: color }} />
        </div>
    )
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div
            className="rounded-[24px] overflow-hidden hover:-translate-y-1 transition-transform duration-300 cursor-pointer bg-white group border border-slate-100/50"
            style={{
                boxShadow: "0 10px 40px -10px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
            }}
        >
            <div className="p-5 sm:p-6">
                <p className="text-[14px] font-medium text-slate-400 mb-5">{title}</p>
                {children}
            </div>
        </div>
    )
}

// ── Filter pill ──────────────────────────────────────────────────────────────
function Pill({ label, active, dot, onClick }: {
    label: string; active?: boolean; dot?: string; onClick?: () => void
}) {
    return (
        <button
            onClick={onClick}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-300
            ${active
                    ? "bg-[#2D2D2D] text-white shadow-md shadow-black/5"
                    : "bg-[#F3F4F6] text-slate-500 hover:bg-[#E5E7EB] hover:text-slate-800"
                }`}
        >
            {dot && <span className="w-1.5 h-1.5 rounded-full shadow-sm" style={{ backgroundColor: dot }} />}
            {label}
        </button>
    )
}

// ── Range input ──────────────────────────────────────────────────────────────
function RangeInput({ prefix = "€" }: { prefix?: string }) {
    return (
        <div className="flex items-center gap-1">
            <span className="text-slate-400 text-[11px] px-1 font-semibold">{prefix}</span>
            <input className="w-14 text-xs font-medium bg-[#F3F4F6] rounded-md px-2 py-1.5 text-slate-700 outline-none focus:ring-1 focus:ring-slate-300 transition-shadow" defaultValue="0" />
            <span className="text-slate-300 text-xs font-semibold">-</span>
            <input className="w-14 text-xs font-medium bg-[#F3F4F6] rounded-md px-2 py-1.5 text-slate-700 outline-none focus:ring-1 focus:ring-slate-300 transition-shadow" defaultValue="99" />
        </div>
    )
}

// ── Data ─────────────────────────────────────────────────────────────────────
const invoices = [
    { id: "123456789", date: "01 Jan 2001", supplier: "COMPANY NAME COMPANY S...", total: "1,165.28", paymentStatus: "Unpaid", status: "draft" },
    { id: "2022-001", date: "23 May 2022", supplier: "", total: "1,350.00", paymentStatus: "Unpaid", status: "draft" },
    { id: "xxx", date: "08 Feb 2026", supplier: "VERENIGING", total: "250.00", paymentStatus: "Unpaid", status: "draft" },
]

// ── Main ──────────────────────────────────────────────────────────────────────
export default function PurchasesPage() {
    const [search, setSearch] = useState("")

    const filtered = invoices.filter(
        (inv) =>
            inv.id.toLowerCase().includes(search.toLowerCase()) ||
            inv.supplier.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6 text-sm font-sans p-2 sm:p-6 bg-[#F8F9FA] rounded-[32px] min-h-[calc(100vh-2rem)]">
            {/* Breadcrumb styled like a pill */}
            <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-[13px] font-medium text-slate-400">
                    <span className="hover:text-slate-800 cursor-pointer transition-colors">Test Org</span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                    <span className="hover:text-slate-800 cursor-pointer transition-colors">EB 2</span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                    <span className="text-slate-800 font-bold">Purchases</span>

                    <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase ml-4 mr-1">3 invoices</span>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-4 gap-5">
                {/* SOURCE */}
                <StatCard title="Source">
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                        <div className="relative flex items-center justify-center">
                            <DonutRing value={3} max={3} color="#FFB649" trackColor="#F4F5F7" size={64} />
                            <span className="absolute text-[16px] font-bold text-slate-800">3</span>
                        </div>
                        <div className="text-[13px] space-y-2 w-full">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB649] inline-block shadow-sm" />
                                    <span className="text-slate-500 font-medium">Upload</span>
                                </span>
                                <span className="font-semibold text-slate-800">3 <span className="text-slate-400 font-normal ml-1">100%</span></span>
                            </div>
                        </div>
                    </div>
                </StatCard>

                {/* AMOUNTS */}
                <StatCard title="Amounts">
                    <div className="space-y-2">
                        <div className="flex justify-between text-[13px]">
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FFB649] inline-block shadow-sm" />
                                <span className="text-slate-500 font-medium">Net amount</span>
                            </span>
                            <span className="font-bold text-slate-800">€2,579.23 <span className="text-slate-400 font-normal">()</span></span>
                        </div>
                        <div className="flex justify-between text-[13px]">
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B] inline-block shadow-sm" />
                                <span className="text-[#FF6B6B] font-medium">Tax</span>
                            </span>
                            <span className="font-bold text-[#FF6B6B]">€186.05 <span className="text-slate-400 font-normal">()</span></span>
                        </div>
                        <ProgressBar value={2579} max={2765} color="#FFB649" trackColor="#F4F5F7" />
                        <div className="flex justify-between text-xs pt-3 border-t border-slate-100/60 mt-2">
                            <span className="text-slate-400 font-medium">+ €2,765.28</span>
                        </div>
                    </div>
                </StatCard>

                {/* PAYMENT */}
                <StatCard title="Payment">
                    <div className="space-y-2">
                        <div className="flex justify-between text-[13px]">
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] inline-block shadow-sm" />
                                <span className="text-slate-500 font-medium">Paid</span>
                            </span>
                            <span className="font-bold text-slate-800">€1,165.28 <span className="text-slate-400 font-normal">(1)</span></span>
                        </div>
                        <div className="flex justify-between text-[13px]">
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B] inline-block shadow-sm" />
                                <span className="text-[#FF6B6B] font-medium">Invoice</span>
                            </span>
                            <span className="font-bold text-[#FF6B6B]">€1,600.00 <span className="text-slate-400 font-normal">(2)</span></span>
                        </div>
                        <ProgressBar value={1165} max={2765} color="#34A853" trackColor="#F4F5F7" />
                        <div className="flex justify-between text-xs pt-3 border-t border-slate-100/60 mt-2">
                            <span className="text-slate-400 font-medium">+ €2,765.28</span>
                        </div>
                    </div>
                </StatCard>

                {/* EXPORT STATUS */}
                <StatCard title="Export Status">
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                        <div className="relative flex items-center justify-center">
                            <DonutRing value={1} max={3} color="#9CA3AF" trackColor="#F4F5F7" size={64} />
                            <span className="absolute text-[16px] font-bold text-slate-800">3</span>
                        </div>
                        <div className="text-[13px] space-y-2 w-full">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] inline-block shadow-sm" />
                                    <span className="text-slate-500 font-medium">Reported</span>
                                </span>
                                <span className="font-semibold text-slate-800">1 <span className="text-slate-400 font-normal ml-1">33%</span></span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB] inline-block shadow-sm" />
                                    <span className="text-slate-500 font-medium">Not exp.</span>
                                </span>
                                <span className="font-semibold text-slate-800">2 <span className="text-slate-400 font-normal ml-1">67%</span></span>
                            </div>
                        </div>
                    </div>
                </StatCard>
            </div>

            {/* Search & action bar */}
            <div className="flex items-center gap-3">
                <div className="relative flex-1 max-w-[400px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        className="pl-11 h-[42px] text-[13px] rounded-full border-transparent bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] focus-visible:ring-1 focus-visible:ring-slate-300 placeholder:text-slate-400 transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                        placeholder="Search on Files by..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex-1" />

                <Button size="sm" className="h-[42px] px-6 rounded-full text-[13px] font-semibold bg-[#2D2D2D] hover:bg-black text-white shadow-md shadow-black/5 gap-2 transition-all">
                    <Plus className="h-4 w-4" /> New
                </Button>
                <Button size="sm" variant="outline" className="h-[42px] w-[42px] p-0 rounded-full border-none bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-800">
                    <Filter className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="h-[42px] w-[42px] p-0 rounded-full border-none bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-800">
                    <Download className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="h-[42px] w-[42px] p-0 rounded-full border-none bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-800">
                    <Settings2 className="h-4 w-4" />
                </Button>
            </div>

            {/* Filters */}
            <div
                className="rounded-[28px] p-6 space-y-5 bg-white border border-slate-100/50"
                style={{
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.03), 0 1px 3px rgba(0,0,0,0.02)",
                }}
            >
                <div className="flex flex-wrap items-center gap-8">
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Invoice max</span>
                        <button className="flex items-center gap-2 text-[12px] font-semibold bg-[#F3F4F6] rounded-full px-4 py-1.5 text-slate-600 hover:bg-[#E5E7EB] hover:text-slate-800 transition-colors">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            Select date range
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Due date</span>
                        <button className="flex items-center gap-2 text-[12px] font-semibold bg-[#F3F4F6] rounded-full px-4 py-1.5 text-slate-600 hover:bg-[#E5E7EB] hover:text-slate-800 transition-colors">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            Select date range
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Excl. VAT</span>
                        <RangeInput />
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Tax</span>
                        <RangeInput />
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Incl. VAT</span>
                        <RangeInput />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-slate-100/60">
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mr-2">Type</span>
                        <Pill label="All" active />
                        <Pill label="Invoice" dot="#333333" />
                        <Pill label="Credit Note" dot="#FFB649" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mr-2">Payment</span>
                        <Pill label="All" active />
                        <Pill label="Paid" dot="#34A853" />
                        <Pill label="Unpaid" dot="#FF6B6B" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mr-2">Status</span>
                        <Pill label="All" active />
                        <Pill label="Draft" dot="#9CA3AF" />
                        <Pill label="Checked" dot="#34A853" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mr-2">Export</span>
                        <Pill label="All" active />
                        <Pill label="Exported" dot="#34A853" />
                        <Pill label="Not exported" dot="#FFB649" />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto pb-4">
                <table className="w-full text-xs border-separate" style={{ borderSpacing: "0 0.5rem" }}>
                    <thead>
                        <tr>
                            <th className="w-12 px-5 py-3">
                                <input type="checkbox" className="rounded-sm border-slate-300 accent-[#2D2D2D] w-3.5 h-3.5 cursor-pointer" />
                            </th>
                            {[
                                { label: "Invoice number", sortable: true },
                                { label: "Date", sortable: true },
                                { label: "Supplier", sortable: true },
                                { label: "Total", sortable: true },
                                { label: "Payment", sortable: true },
                                { label: "Status", sortable: false },
                                { label: "", sortable: false },
                                { label: "", sortable: false },
                                { label: "", sortable: false },
                            ].map((col, idx) => (
                                <th key={idx} className="px-3 py-3 text-left font-normal first:pl-5">
                                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                                        {col.label}
                                        {col.sortable && <ArrowUpDown className="h-3 w-3 text-slate-300 flex-shrink-0" />}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((inv, i) => (
                            <tr
                                key={i}
                                className="group bg-[#E8EAEF]/40 hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 cursor-pointer"
                            >
                                <td className="px-5 py-4 rounded-l-[24px]">
                                    <input type="checkbox" className="rounded-sm border-slate-300 accent-[#2D2D2D] w-3.5 h-3.5 cursor-pointer opacity-50 group-hover:opacity-100 transition-opacity" />
                                </td>
                                <td className="px-3 py-4">
                                    <span className="font-semibold text-slate-700 group-hover:text-black transition-colors">{inv.id}</span>
                                </td>
                                <td className="px-3 py-4">
                                    <span className="text-slate-500 font-medium tabular-nums">{inv.date}</span>
                                </td>
                                <td className="px-3 py-4 max-w-[140px] truncate">
                                    <span className="text-slate-700 font-medium">{inv.supplier || <span className="text-slate-300 italic">—</span>}</span>
                                </td>
                                <td className="px-3 py-4">
                                    <span className="font-bold text-slate-800 tabular-nums">€{inv.total}</span>
                                </td>
                                <td className="px-3 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${inv.paymentStatus === 'Unpaid'
                                            ? 'bg-[#FFF0F0] text-[#FF6B6B] border border-[#FFE0E0]'
                                            : 'bg-[#F0FFF4] text-[#34A853] border border-[#E0FFE8]'
                                        }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${inv.paymentStatus === 'Unpaid' ? 'bg-[#FF6B6B]' : 'bg-[#34A853]'}`} />
                                        {inv.paymentStatus}
                                    </span>
                                </td>
                                <td className="px-3 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#F8F9FA] text-slate-500 border border-slate-200/60">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                                        Draft
                                    </span>
                                </td>
                                <td className="px-2 py-4">
                                    <button className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100">
                                        <FileDown className="h-4 w-4" />
                                    </button>
                                </td>
                                <td className="px-2 py-4">
                                    <button className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100">
                                        <Eye className="h-4 w-4" />
                                    </button>
                                </td>
                                <td className="px-2 py-4 rounded-r-[24px] pr-5">
                                    <button className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan={10} className="px-5 py-12 text-center text-slate-400 text-xs font-medium rounded-[24px] bg-white border border-slate-100/50">
                                    No results found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
