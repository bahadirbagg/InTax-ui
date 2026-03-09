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
    Upload,
    CheckSquare,
    XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// ── Circular donut progress ──────────────────────────────────────────────────
function DonutRing({
    value,
    max,
    color = "#f97316",
    size = 60,
}: {
    value: number
    max: number
    color?: string
    size?: number
}) {
    const r = (size - 8) / 2
    const circ = 2 * Math.PI * r
    const pct = max === 0 ? 0 : (value / max) * circ

    return (
        <svg width={size} height={size} className="-rotate-90">
            <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke="#f3f4f6"
                strokeWidth={6}
            />
            <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={color}
                strokeWidth={6}
                strokeDasharray={circ}
                strokeDashoffset={circ - pct}
                strokeLinecap="round"
            />
        </svg>
    )
}

// ── Thin progress bar ────────────────────────────────────────────────────────
function ProgressBar({
    value,
    max,
    color = "#22c55e",
    subtleGlow = true,
}: {
    value: number
    max: number
    color?: string
    subtleGlow?: boolean
}) {
    const pct = max === 0 ? 0 : Math.round((value / max) * 100)
    return (
        <div className="w-full h-[3px] rounded-full mb-1 relative bg-gray-200">
            <div
                className="h-full rounded-full transition-all relative z-10"
                style={{
                    width: `${pct}%`,
                    backgroundColor: color,
                    boxShadow: subtleGlow ? `0 0 6px 0px ${color}33` : "none",
                }}
            />
        </div>
    )
}

// ── Filter pill toggle ──────────────────────────────────────────────────────
function Pill({
    label,
    active,
    dot,
    onClick,
}: {
    label: string
    active?: boolean
    dot?: string
    onClick?: () => void
}) {
    return (
        <button
            onClick={onClick}
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border transition-colors
        ${active
                    ? "bg-blue-50 border-blue-200 text-blue-700"
                    : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
        >
            {dot && (
                <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: dot }}
                />
            )}
            {label}
        </button>
    )
}

// ── Mini range input pair ───────────────────────────────────────────────────
function RangeInput({ prefix = "€" }: { prefix?: string }) {
    return (
        <div className="flex items-center gap-1">
            <span className="text-gray-400 text-xs">{prefix}</span>
            <input
                className="w-12 text-xs border border-gray-200 rounded px-1 py-0.5 text-gray-700 focus:outline-none focus:border-blue-400"
                defaultValue="0"
            />
            <span className="text-gray-300 text-xs">-</span>
            <input
                className="w-12 text-xs border border-gray-200 rounded px-1 py-0.5 text-gray-700 focus:outline-none focus:border-blue-400"
                defaultValue="99"
            />
        </div>
    )
}

// ── Data ────────────────────────────────────────────────────────────────────
const invoices = [
    {
        id: "123456789",
        date: "01 Jan 2001",
        supplier: "COMPANY NAME COMPANY S...",
        total: "1,165.28",
        paymentStatus: "Unpaid",
        status: "draft",
    },
    {
        id: "2022-001",
        date: "23 May 2022",
        supplier: "",
        total: "1,350.00",
        paymentStatus: "Unpaid",
        status: "draft",
    },
    {
        id: "xxx",
        date: "08 Feb 2026",
        supplier: "VERENIGING",
        total: "250.00",
        paymentStatus: "Unpaid",
        status: "draft",
    },
]

// ── Main page ───────────────────────────────────────────────────────────────
export default function PurchasesPage() {
    const [search, setSearch] = useState("")

    const filtered = invoices.filter(
        (inv) =>
            inv.id.toLowerCase().includes(search.toLowerCase()) ||
            inv.supplier.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-4 text-sm">
            {/* ── Breadcrumb ── */}
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="text-gray-700 font-medium">Test Org</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-gray-700 font-medium">EB 2</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-gray-900 font-semibold">Purchases</span>

                <div className="ml-auto">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h18M3 16h18" /></svg>
                    </Button>
                </div>
            </div>

            {/* ── Summary cards ── */}
            <div className="grid grid-cols-4 gap-3">
                {/* SOURCE */}
                <div
                    className="rounded-2xl p-5 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                        background: `
                            radial-gradient(ellipse 40% 45px at 15% 0%, rgba(255, 197, 194, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 40% 0%, rgba(161, 196, 253, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 65% 0%, rgba(194, 229, 156, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 90% 0%, rgba(252, 234, 187, 0.7) 0%, transparent 100%),
                            #f3f4f6
                        `,
                        boxShadow: "0 4px 20px -2px rgba(0,0,0,0.05), 0 0 3px rgba(0,0,0,0.02)",
                    }}
                >
                    <p className="text-xs font-bold text-slate-600 mb-3">Source</p>
                    <div className="flex items-center gap-3">
                        <div
                            className="relative flex items-center justify-center"
                            style={{
                                filter: "drop-shadow(0 -1px 2px #f2d97a22) drop-shadow(0 1px 2px #f2d97a22)",
                            }}
                        >
                            <DonutRing value={3} max={3} color="#f2d97a" size={56} />
                            <span className="absolute text-sm font-bold text-slate-700">3</span>
                        </div>
                        <div className="text-xs text-slate-700 font-semibold space-y-1">
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#f2d97a" }} />
                                <span>3 &nbsp;<span className="text-slate-400 font-medium">100%</span>&nbsp;Upload</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AMOUNTS */}
                <div
                    className="rounded-2xl p-5 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                        background: `
                            radial-gradient(ellipse 40% 45px at 15% 0%, rgba(255, 197, 194, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 40% 0%, rgba(161, 196, 253, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 65% 0%, rgba(194, 229, 156, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 90% 0%, rgba(252, 234, 187, 0.7) 0%, transparent 100%),
                            #f3f4f6
                        `,
                        boxShadow: "0 4px 20px -2px rgba(0,0,0,0.05), 0 0 3px rgba(0,0,0,0.02)",
                    }}
                >
                    <p className="text-xs font-bold text-slate-600 mb-3">Amounts</p>
                    <div className="space-y-2">
                        <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#ff7700" }} />
                                    <span className="text-slate-700">Net amount</span>
                                </span>
                                <span className="font-bold" style={{ color: "#ff7700" }}>€2,579.23 <span className="text-slate-400 font-medium">()</span></span>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-semibold mb-0.5">
                                    <span className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full inline-block bg-rose-500 shadow-[0_-1px_2px_0px_rgba(244,63,94,0.3),0_1px_2px_0px_rgba(244,63,94,0.3)]" />
                                        <span className="text-slate-700">Tax</span>
                                    </span>
                                    <span className="font-bold text-rose-500">€186.05 <span className="text-slate-400 font-medium">()</span></span>
                                </div>
                            </div>
                            <ProgressBar value={2579} max={2765} color="#ff7700" />
                        </div>
                        <div className="flex justify-between text-xs font-bold pt-1.5 border-t border-slate-200/60">
                            <span className="text-slate-600">+ €2,765.28</span>
                        </div>
                    </div>
                </div>

                {/* PAYMENT */}
                <div
                    className="rounded-2xl p-5 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                        background: `
                            radial-gradient(ellipse 40% 45px at 15% 0%, rgba(255, 197, 194, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 40% 0%, rgba(161, 196, 253, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 65% 0%, rgba(194, 229, 156, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 90% 0%, rgba(252, 234, 187, 0.7) 0%, transparent 100%),
                            #f3f4f6
                        `,
                        boxShadow: "0 4px 20px -2px rgba(0,0,0,0.05), 0 0 3px rgba(0,0,0,0.02)",
                    }}
                >
                    <p className="text-xs font-bold text-slate-600 mb-3">Payment</p>
                    <div className="space-y-2">
                        <div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#ff7700" }} />
                                    <span className="text-slate-700">Paid</span>
                                </span>
                                <span className="font-bold" style={{ color: "#ff7700" }}>€1,165.28 <span className="text-slate-400 font-medium">(1)</span></span>
                            </div>
                            <div className="flex justify-between text-xs font-semibold mb-1">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full inline-block bg-rose-500" />
                                    <span className="text-slate-700">Invoice</span>
                                </span>
                                <span className="font-bold text-rose-500">€1,600.00 <span className="text-slate-400 font-medium">(2)</span></span>
                            </div>
                            <ProgressBar value={1165} max={2765} color="#ff7700" />
                        </div>
                        <div className="flex justify-between text-xs font-bold pt-1.5 border-t border-slate-200/60">
                            <span className="text-slate-600">+ €2,765.28</span>
                        </div>
                    </div>
                </div>

                {/* EXPORT STATUS */}
                <div
                    className="rounded-2xl p-5 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                        background: `
                            radial-gradient(ellipse 40% 45px at 15% 0%, rgba(255, 197, 194, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 40% 0%, rgba(161, 196, 253, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 65% 0%, rgba(194, 229, 156, 0.7) 0%, transparent 100%),
                            radial-gradient(ellipse 40% 45px at 90% 0%, rgba(252, 234, 187, 0.7) 0%, transparent 100%),
                            #f3f4f6
                        `,
                        boxShadow: "0 4px 20px -2px rgba(0,0,0,0.05), 0 0 3px rgba(0,0,0,0.02)",
                    }}
                >
                    <p className="text-xs font-bold text-slate-700 mb-4">Export Status</p>
                    <div className="flex items-center gap-3">
                        <div
                            className="relative flex items-center justify-center"
                            style={{
                                filter: "drop-shadow(0 -1px 2px #f2d97a22) drop-shadow(0 1px 2px #f2d97a22)",
                            }}
                        >
                            <DonutRing value={1} max={3} color="#f2d97a" size={56} />
                            <span className="absolute text-sm font-bold text-slate-700">3</span>
                        </div>
                        <div className="text-xs text-slate-700 font-semibold space-y-1">
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#f2d97a" }} />
                                <span>1 <span className="text-slate-500 font-medium">33%</span> Reported</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#f2d97a80" }} />
                                <span>2 <span className="text-slate-500 font-medium">67%</span> Not exported</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Search & action bar ── */}
            <div className="flex items-center gap-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <Input
                        className="pl-8 h-8 text-xs border-transparent rounded-xl shadow-sm focus-visible:ring-1 focus-visible:ring-gray-200"
                        style={{ backgroundColor: "#f3f4f6" }}
                        placeholder="Search content..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/50 rounded-xl shadow-sm" style={{ backgroundColor: "#f3f4f6" }}>
                    <Plus className="h-3.5 w-3.5 text-gray-400" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/50 rounded-xl shadow-sm" style={{ backgroundColor: "#f3f4f6" }}>
                    <Filter className="h-3.5 w-3.5 text-gray-400" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/50 rounded-xl shadow-sm" style={{ backgroundColor: "#f3f4f6" }}>
                    <Settings2 className="h-3.5 w-3.5 text-gray-400" />
                </Button>
            </div>

            {/* ── Filters row 1: Date & Amount ranges ── */}
            <div className="rounded-2xl p-4 shadow-sm space-y-3" style={{ backgroundColor: "#f3f4f6" }}>
                <div className="flex flex-wrap items-center gap-6">
                    {/* Invoice date */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Invoice date</span>
                        <button className="flex items-center gap-1.5 text-xs border border-gray-200 rounded px-2 py-0.5 text-gray-600 hover:bg-gray-50">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            Select date range
                        </button>
                    </div>
                    {/* Due date */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Due date</span>
                        <button className="flex items-center gap-1.5 text-xs border border-gray-200 rounded px-2 py-0.5 text-gray-600 hover:bg-gray-50">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            Select date range
                        </button>
                    </div>
                    {/* Excl. VAT */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Excl. VAT</span>
                        <RangeInput />
                    </div>
                    {/* Tax */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Tax</span>
                        <RangeInput />
                    </div>
                    {/* Incl. VAT */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Incl. VAT</span>
                        <RangeInput />
                    </div>
                </div>

                {/* ── Filters row 2: Type / Payment status / Delivery method / Status / Export ── */}
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-gray-100">
                    {/* Type */}
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-400 font-medium">Type</span>
                        <Pill label="All" active />
                        <Pill label="Invoice" dot="#ff7700" />
                        <Pill label="Credit Note" dot="#f2d97a" />
                    </div>
                    {/* Payment status */}
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-400 font-medium">Payment status</span>
                        <Pill label="All" active />
                        <Pill label="Paid" dot="#ff7700" />
                        <Pill label="Unpaid" dot="#f43f5e" />
                    </div>
                    {/* Delivery method */}
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-400 font-medium">Delivery method</span>
                        <Pill label="All" active />
                        <Pill label="Prepaid" dot="#ff7700" />
                        <Pill label="Upload" dot="#f2d97a" />
                    </div>
                    {/* Status */}
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-400 font-medium">Status</span>
                        <Pill label="All" active />
                        <Pill label="Draft" dot="#9ca3af" />
                        <Pill label="Checked" dot="#ff7700" />
                    </div>
                    {/* Export */}
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-400 font-medium">Export</span>
                        <Pill label="All" active />
                        <Pill label="Exported" dot="#ff7700" />
                        <Pill label="Not exported" dot="#f43f5e" />
                    </div>
                </div>
            </div>

            {/* ── Table ── */}
            <div className="space-y-1.5 pt-4">
                {/* Header row */}
                <div className="grid text-[10px] font-medium text-slate-400 uppercase tracking-widest px-5 pb-4"
                    style={{ gridTemplateColumns: "36px 1.5fr 1fr 1.5fr 1fr 1fr 90px 44px 44px 44px" }}>
                    <span></span>
                    <span className="flex items-center gap-1">Invoice number</span>
                    <span className="flex items-center gap-1">Date</span>
                    <span className="flex items-center gap-1">Supplier</span>
                    <span className="flex items-center gap-1">Total</span>
                    <span className="flex items-center gap-1">Payment</span>
                    <span>Status</span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                {/* Card rows */}
                {filtered.map((inv, i) => (
                    <div
                        key={i}
                        className="grid items-center px-5 py-3 bg-white/40 rounded-[20px] border border-gray-200/30 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] hover:border-gray-200 hover:-translate-y-0.5 transition-all duration-300 text-xs cursor-pointer group"
                        style={{ gridTemplateColumns: "36px 1.5fr 1fr 1.5fr 1fr 1fr 90px 44px 44px 44px" }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#f3f4f6" }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "" }}
                    >
                        <input type="checkbox" className="rounded border-gray-300 accent-blue-500" />
                        <button className="text-blue-600 hover:underline font-semibold text-left group-hover:text-blue-700">{inv.id}</button>
                        <span className="text-gray-600 group-hover:text-gray-800 group-hover:font-medium">{inv.date}</span>
                        <span className="text-gray-700 truncate pr-2 group-hover:text-gray-900 group-hover:font-medium">{inv.supplier || <span className="text-gray-300 italic">—</span>}</span>
                        <span className="font-bold text-gray-800 tabular-nums group-hover:text-black">€{inv.total}</span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100/80 text-gray-600 font-medium w-fit">
                            <span className={`w-1.5 h-1.5 rounded-full inline-block ${inv.paymentStatus === "Paid" ? "" : "bg-rose-500"}`} style={inv.paymentStatus === "Paid" ? { backgroundColor: "#ff7700" } : {}} />
                            {inv.paymentStatus}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100/80 text-gray-600 font-medium w-fit">
                            <span className="w-1.5 h-1.5 rounded-full inline-block bg-gray-400" />
                            Draft
                        </span>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                            <FileDown className="h-3.5 w-3.5 text-gray-400" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                            <Eye className="h-3.5 w-3.5 text-gray-500" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                            <MoreHorizontal className="h-3.5 w-3.5 text-gray-400" />
                        </button>
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="text-center py-12 text-gray-400 text-xs bg-white rounded-xl border border-gray-100">
                        No results found
                    </div>
                )}
            </div>
        </div>
    )
}
