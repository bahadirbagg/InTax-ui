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
                stroke="rgba(148, 163, 184, 0.4)"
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
        <div
            className="w-full h-[3px] rounded-full mb-1 relative"
            style={{ backgroundColor: "rgba(148, 163, 184, 0.4)" }}
        >
            <div
                className="h-full rounded-full transition-all relative z-10"
                style={{
                    width: `${pct}%`,
                    backgroundColor: color,
                    boxShadow: subtleGlow ? `0 1.5px 3.5px 0px ${color}33, 0 -1.5px 3.5px 0px ${color}33` : "none",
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
            className={`
                inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium
                border transition-all duration-200 ease-out cursor-pointer select-none
                hover:scale-[1.03] active:scale-[0.97]
                ${active
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50/80 border-blue-200/80 text-blue-700 shadow-[0_1px_4px_rgba(59,130,246,0.10)]"
                    : "bg-white/80 border-slate-200/60 text-slate-600 hover:bg-white hover:border-slate-300/80 hover:shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                }
            `}
        >
            {dot && (
                <span
                    className="w-2 h-2 rounded-full flex-shrink-0 ring-1 ring-white/80"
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
        <div className="inline-flex items-center gap-0.5 bg-white/90 rounded-lg border border-slate-200/60 px-2 py-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 focus-within:border-blue-300 focus-within:shadow-[0_0_0_2px_rgba(59,130,246,0.08)]">
            <span className="text-slate-400 text-xs">{prefix}</span>
            <input
                className="w-12 text-xs px-1 py-0.5 text-slate-700 bg-transparent focus:outline-none placeholder:text-gray-300 tabular-nums"
                defaultValue="0"
                placeholder="min"
            />
            <span className="text-slate-300 text-[10px] font-medium px-0.5">–</span>
            <input
                className="w-12 text-xs px-1 py-0.5 text-slate-700 bg-transparent focus:outline-none placeholder:text-gray-300 tabular-nums"
                defaultValue="99"
                placeholder="max"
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

    // ── Filter state ──
    const [filters, setFilters] = useState<Record<string, string>>({
        type: "All",
        paymentStatus: "All",
        deliveryMethod: "All",
        status: "All",
        export: "All",
    })

    const filterGroups = [
        {
            key: "type",
            label: "Type",
            options: [
                { label: "All" },
                { label: "Invoice", dot: "#ff7700" },
                { label: "Credit Note", dot: "#f2d97a" },
            ],
        },
        {
            key: "paymentStatus",
            label: "Payment status",
            options: [
                { label: "All" },
                { label: "Paid", dot: "#ff7700" },
                { label: "Unpaid", dot: "#f43f5e" },
            ],
        },
        {
            key: "deliveryMethod",
            label: "Delivery method",
            options: [
                { label: "All" },
                { label: "Prepaid", dot: "#ff7700" },
                { label: "Upload", dot: "#f2d97a" },
            ],
        },
        {
            key: "status",
            label: "Status",
            options: [
                { label: "All" },
                { label: "Draft", dot: "#9ca3af" },
                { label: "Checked", dot: "#ff7700" },
            ],
        },
        {
            key: "export",
            label: "Export",
            options: [
                { label: "All" },
                { label: "Exported", dot: "#ff7700" },
                { label: "Not exported", dot: "#f43f5e" },
            ],
        },
    ]

    const dateFilters = [
        { label: "Invoice date" },
        { label: "Due date" },
    ]

    const amountFilters = [
        { label: "Excl. VAT" },
        { label: "Tax" },
        { label: "Incl. VAT" },
    ]

    const filtered = invoices.filter(
        (inv) =>
            inv.id.toLowerCase().includes(search.toLowerCase()) ||
            inv.supplier.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6 text-sm">
            {/* ── Breadcrumb ── */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="text-slate-600 font-medium">Test Org</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-slate-600 font-medium">EB 2</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-slate-900 font-semibold">Purchases</span>

                <div className="ml-auto">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h18M3 16h18" /></svg>
                    </Button>
                </div>
            </div>

            {/* ── Summary cards ── */}
            <div className="grid grid-cols-4 gap-4">
                {/* SOURCE */}
                <div
                    className="rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-all duration-400 border border-slate-200/30 relative"
                    style={{
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                        boxShadow: "0 0 20px 0px rgba(255, 255, 255, 0.3), 0 4px 12px rgba(0,0,0,0.03)",
                    }}
                >
                    <p className="text-[13px] font-bold text-slate-700 mb-3 tracking-tight">Source</p>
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
                    className="rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-all duration-400 border border-slate-200/30 relative"
                    style={{
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                        boxShadow: "0 0 20px 0px rgba(255, 255, 255, 0.3), 0 4px 12px rgba(0,0,0,0.03)",
                    }}
                >
                    <p className="text-[13px] font-bold text-slate-700 mb-3 tracking-tight">Amounts</p>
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
                    className="rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-all duration-400 border border-slate-200/30 relative"
                    style={{
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                        boxShadow: "0 0 20px 0px rgba(255, 255, 255, 0.3), 0 4px 12px rgba(0,0,0,0.03)",
                    }}
                >
                    <p className="text-[13px] font-bold text-slate-700 mb-3 tracking-tight">Payment</p>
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
                    className="rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-all duration-400 border border-slate-200/30 relative"
                    style={{
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                        boxShadow: "0 0 20px 0px rgba(255, 255, 255, 0.3), 0 4px 12px rgba(0,0,0,0.03)",
                    }}
                >
                    <p className="text-[13px] font-bold text-slate-700 mb-3 tracking-tight">Export Status</p>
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
                                <span>1 <span className="text-slate-400 font-medium">33%</span> Reported</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#f2d97a80" }} />
                                <span>2 <span className="text-slate-400 font-medium">67%</span> Not exported</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Search & action bar ── */}
            <div className="flex items-center gap-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <Input
                        className="pl-8 h-8 text-xs bg-white/40 border border-slate-200/30 rounded-xl shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] focus-visible:ring-1 focus-visible:ring-slate-300"
                        placeholder="Search content..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-xl bg-white/40 border border-slate-200/30 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] hover:bg-white/70">
                    <Plus className="h-3.5 w-3.5 text-slate-400" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-xl bg-white/40 border border-slate-200/30 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] hover:bg-white/70">
                    <Filter className="h-3.5 w-3.5 text-slate-400" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-xl bg-white/40 border border-slate-200/30 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)] hover:bg-white/70">
                    <Settings2 className="h-3.5 w-3.5 text-slate-400" />
                </Button>
            </div>

            {/* ── Filters ── */}
            <div
                className="rounded-2xl overflow-hidden bg-white/40 border border-slate-200/30"
                style={{
                    boxShadow: "0 0 20px 0px rgba(255, 255, 255, 0.3), 0 4px 12px rgba(0,0,0,0.03)",
                }}
            >
                {/* Row 1 — Date & Amount ranges */}
                <div className="px-5 py-3.5">
                    <div className="flex flex-wrap items-center gap-5">
                        {dateFilters.map((df) => (
                            <div key={df.label} className="flex items-center gap-2">
                                <span className="text-[11px] text-slate-500 font-semibold tracking-wide whitespace-nowrap">
                                    {df.label}
                                </span>
                                <button className="group inline-flex items-center gap-1.5 text-xs border border-slate-200/60 rounded-lg px-2.5 py-1 text-slate-600 bg-white/80 hover:bg-white hover:border-slate-300/80 hover:shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all duration-200 cursor-pointer">
                                    <Calendar className="h-3 w-3 text-slate-400 group-hover:text-blue-500 transition-colors duration-200" />
                                    <span className="text-slate-500 group-hover:text-slate-700 transition-colors duration-200">
                                        Select range
                                    </span>
                                </button>
                            </div>
                        ))}

                        <div className="w-px h-5 bg-slate-200/60 mx-0.5" />

                        {amountFilters.map((af) => (
                            <div key={af.label} className="flex items-center gap-2">
                                <span className="text-[11px] text-slate-500 font-semibold tracking-wide whitespace-nowrap">
                                    {af.label}
                                </span>
                                <RangeInput />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="mx-5">
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />
                </div>

                {/* Row 2 — Category filters */}
                <div className="px-5 py-3.5">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                        {filterGroups.map((group) => (
                            <div key={group.key} className="flex items-center gap-1.5">
                                <span className="text-[11px] text-slate-400 font-semibold tracking-wide mr-0.5">
                                    {group.label}
                                </span>
                                {group.options.map((opt) => (
                                    <Pill
                                        key={opt.label}
                                        label={opt.label}
                                        dot={opt.dot}
                                        active={filters[group.key] === opt.label}
                                        onClick={() =>
                                            setFilters((prev) => ({
                                                ...prev,
                                                [group.key]: opt.label,
                                            }))
                                        }
                                    />
                                ))}
                            </div>
                        ))}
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
                        className="grid items-center px-5 py-3 bg-white/40 rounded-[20px] border border-slate-200/30 hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 text-xs cursor-pointer group"
                        style={{
                            gridTemplateColumns: "36px 1.5fr 1fr 1.5fr 1fr 1fr 90px 44px 44px 44px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.03)"
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.65)" }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "" }}
                    >
                        <input type="checkbox" className="rounded border-slate-300 accent-blue-500" />
                        <button className="text-blue-600 hover:underline font-semibold text-left group-hover:text-blue-700">{inv.id}</button>
                        <span className="text-slate-600 group-hover:text-slate-800 group-hover:font-medium">{inv.date}</span>
                        <span className="text-slate-700 truncate pr-2 group-hover:text-slate-900 group-hover:font-medium">{inv.supplier || <span className="text-slate-300 italic">—</span>}</span>
                        <span className="font-bold text-slate-800 tabular-nums group-hover:text-slate-950">€{inv.total}</span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/60 text-slate-600 font-medium w-fit shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                            <span className={`w-2 h-2 rounded-full inline-block shrink-0 shadow-[0_0_0_1px_rgba(255,255,255,0.8)] ${inv.paymentStatus === "Paid" ? "" : "bg-rose-500"}`} style={inv.paymentStatus === "Paid" ? { backgroundColor: "#ff7700" } : {}} />
                            {inv.paymentStatus}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/60 text-slate-600 font-medium w-fit shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                            <span className="w-2 h-2 rounded-full inline-block bg-slate-400 shrink-0 shadow-[0_0_0_1px_rgba(255,255,255,0.8)]" />
                            Draft
                        </span>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200/60 hover:bg-white/80 transition-colors">
                            <FileDown className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200/60 hover:bg-white/80 transition-colors">
                            <Eye className="h-3.5 w-3.5 text-slate-500" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200/60 hover:bg-white/80 transition-colors">
                            <MoreHorizontal className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="text-center py-12 text-slate-400 text-xs bg-white/40 rounded-xl border border-slate-200/30">
                        No results found
                    </div>
                )}
            </div>
        </div>
    )
}
