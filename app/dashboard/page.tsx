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

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Plus, ArrowUpRight, ArrowDownRight, Wallet, Users, FileText, Lightbulb, ArrowRight, Send, CalendarDays, DollarSign, User, Mail, BellRing, CheckCircle, Clock } from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* HEADER SECTION */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
                <div className="animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-3xl font-semibold bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent">
                        Good Morning, Alex ✨
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">Here is what's happening with your finances today.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-gray-200 rounded-2xl bg-white/60 backdrop-blur-sm shadow-sm hover:bg-white text-gray-700">
                        Download Report
                    </Button>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button className="bg-white text-gray-800 hover:bg-gray-50 rounded-2xl shadow-[0_4px_14px_rgba(0,0,0,0.05)] border border-gray-100 font-medium">
                                <Plus className="mr-2 h-4 w-4" /> Create Invoice
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="sm:max-w-[480px] bg-white/90 backdrop-blur-2xl border-l border-white/50 shadow-2xl p-0 overflow-y-auto">
                            <SheetHeader className="p-6 pb-4 border-b border-gray-100">
                                <SheetTitle className="text-xl font-semibold text-gray-900">Create New Invoice</SheetTitle>
                                <SheetDescription className="text-gray-500 text-sm">Fill in the details below to generate and send a new invoice.</SheetDescription>
                            </SheetHeader>

                            <div className="p-6 space-y-5">
                                {/* Client Selection */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <User className="h-4 w-4 text-gray-400" /> Client
                                    </label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-gray-200 bg-white/80 h-11 focus:ring-0 focus:ring-offset-0 focus:border-gray-300">
                                            <SelectValue placeholder="Select a client" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl bg-white/90 backdrop-blur-xl border-gray-200">
                                            <SelectItem value="acme" className="rounded-lg">Acme Corp</SelectItem>
                                            <SelectItem value="nova" className="rounded-lg">Nova Ltd</SelectItem>
                                            <SelectItem value="pixel" className="rounded-lg">Pixel Inc</SelectItem>
                                            <SelectItem value="stark" className="rounded-lg">Stark Industries</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Amount & Due Date */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <DollarSign className="h-4 w-4 text-gray-400" /> Amount
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="0.00"
                                            className="rounded-xl border-gray-200 bg-white/80 h-11 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <CalendarDays className="h-4 w-4 text-gray-400" /> Due Date
                                        </label>
                                        <Input
                                            type="date"
                                            className="rounded-xl border-gray-200 bg-white/80 h-11 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300"
                                        />
                                    </div>
                                </div>

                                {/* Invoice Title */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Invoice Title</label>
                                    <Input
                                        placeholder="e.g. Website Redesign - Phase 2"
                                        className="rounded-xl border-gray-200 bg-white/80 h-11 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300"
                                    />
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Description</label>
                                    <Textarea
                                        placeholder="Add notes or line item details..."
                                        rows={4}
                                        className="rounded-xl border-gray-200 bg-white/80 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-300"
                                    />
                                </div>

                                {/* Tax & Payment Terms */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Tax Rate</label>
                                        <Select>
                                            <SelectTrigger className="rounded-xl border-gray-200 bg-white/80 h-11 focus:ring-0 focus:ring-offset-0 focus:border-gray-300">
                                                <SelectValue placeholder="Select" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl bg-white/90 backdrop-blur-xl border-gray-200">
                                                <SelectItem value="0" className="rounded-lg">No Tax</SelectItem>
                                                <SelectItem value="10" className="rounded-lg">10%</SelectItem>
                                                <SelectItem value="18" className="rounded-lg">18% (KDV)</SelectItem>
                                                <SelectItem value="20" className="rounded-lg">20%</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Payment Terms</label>
                                        <Select>
                                            <SelectTrigger className="rounded-xl border-gray-200 bg-white/80 h-11 focus:ring-0 focus:ring-offset-0 focus:border-gray-300">
                                                <SelectValue placeholder="Select" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl bg-white/90 backdrop-blur-xl border-gray-200">
                                                <SelectItem value="net15" className="rounded-lg">Net 15</SelectItem>
                                                <SelectItem value="net30" className="rounded-lg">Net 30</SelectItem>
                                                <SelectItem value="net60" className="rounded-lg">Net 60</SelectItem>
                                                <SelectItem value="due" className="rounded-lg">Due on Receipt</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <div className="p-6 pt-4 border-t border-gray-100 mt-auto">
                                <div className="flex gap-3">
                                    <Button variant="outline" className="flex-1 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50 h-11">
                                        Save as Draft
                                    </Button>
                                    <Button className="flex-1 rounded-xl bg-gray-900 text-white hover:bg-gray-800 h-11 font-medium shadow-lg shadow-gray-900/10">
                                        <Send className="mr-2 h-4 w-4" /> Send Invoice
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            {/* INSIGHTS / ALERTS BANNER */}
            <div className="animate-in fade-in slide-in-from-top-4 duration-700 delay-150 relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-purple-500/10 border border-indigo-500/20 p-4 sm:p-5 backdrop-blur-md">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="bg-white/80 p-2 rounded-xl text-indigo-600 shrink-0 shadow-sm border border-indigo-100">
                        <Lightbulb className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-sm font-semibold text-indigo-900">AI Insight: Overdue Invoices</h3>
                        <p className="text-sm text-indigo-700 mt-1">You have 2 invoices extending beyond their due date. AI suggests sending a polite reminder now to process payments before the weekend.</p>
                    </div>
                    <Button variant="outline" className="shrink-0 mt-3 sm:mt-0 bg-white/80 hover:bg-white hover:shadow-md text-indigo-700 border-indigo-200 rounded-xl text-sm font-medium transition-all shadow-sm">
                        Send Reminders <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* KPI CARDS */}
            <div className="grid gap-6 md:grid-cols-3">
                {[
                    {
                        title: "Total Revenue",
                        value: "$142,300",
                        trend: "+12.5%",
                        trendUp: true,
                        icon: Wallet,
                        color: "text-blue-600",
                        bg: "bg-blue-50"
                    },
                    {
                        title: "Active Clients",
                        value: "1,240",
                        trend: "+4.1%",
                        trendUp: true,
                        icon: Users,
                        color: "text-indigo-600",
                        bg: "bg-indigo-50"
                    },
                    {
                        title: "Overdue Invoices",
                        value: "$8,450",
                        trend: "-2.3%",
                        trendUp: false,
                        icon: FileText,
                        color: "text-red-600",
                        bg: "bg-red-50"
                    },
                ].map((item, i) => (
                    <Card
                        key={i}
                        className="soft-card border-none bg-white/60 backdrop-blur-md hover:shadow-lg hover:bg-white/80 hover:-translate-y-1 transition-all duration-300"
                    >
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className={`p-3 rounded-2xl ${item.bg} ${item.color}`}>
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div className={`flex items-center text-sm font-medium ${item.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                                    {item.trend}
                                    {item.trendUp ? <ArrowUpRight className="h-4 w-4 ml-1" /> : <ArrowDownRight className="h-4 w-4 ml-1" />}
                                </div>
                            </div>
                            <p className="text-sm font-medium text-gray-500 mt-6">{item.title}</p>
                            <h2 className="text-3xl font-bold mt-1 text-gray-800">
                                {item.value}
                            </h2>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* RECENT INVOICES TABLE */}
            <Card className="soft-card overflow-hidden border-none bg-white/60 backdrop-blur-md">
                <CardHeader className="px-6 py-5 border-b border-gray-100 flex flex-row items-center justify-between gap-4">
                    <CardTitle className="text-lg font-semibold text-gray-800">
                        Recent Invoices
                    </CardTitle>
                    <Button variant="ghost" className="text-gray-500 hover:text-gray-900 hover:bg-gray-100 -mr-2 rounded-xl">
                        View All
                    </Button>
                </CardHeader>

                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-gray-50/60 text-gray-500">
                            <TableRow>
                                <TableHead className="px-6 py-4">Invoice NO.</TableHead>
                                <TableHead className="px-6 py-4">Client</TableHead>
                                <TableHead className="px-6 py-4">Amount</TableHead>
                                <TableHead className="px-6 py-4">Status</TableHead>
                                <TableHead className="px-6 py-4">Due Date</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {[
                                { no: "INV-1032", client: "Acme Corp", amount: "$2,400.00", status: "Paid", due: "12 Oct 2025" },
                                { no: "INV-1033", client: "Nova Ltd", amount: "$1,200.00", status: "Pending", due: "24 Oct 2025" },
                                { no: "INV-1034", client: "Pixel Inc", amount: "$850.00", status: "Overdue", due: "05 Oct 2025" },
                                { no: "INV-1035", client: "Stark Ind.", amount: "$15,000.00", status: "Draft", due: "30 Oct 2025" },
                            ].map((row, i) => (
                                <TableRow key={i} className="hover:bg-white/60 hover:shadow-sm transition-all duration-200">
                                    <TableCell className="px-6 py-4 font-medium text-gray-800">
                                        {row.no}
                                    </TableCell>
                                    <TableCell className="px-6 py-4 text-gray-600 font-medium">
                                        {row.client}
                                    </TableCell>
                                    <TableCell className="px-6 py-4 text-gray-800 font-semibold">
                                        {row.amount}
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <StatusBadge status={row.status} />
                                    </TableCell>
                                    <TableCell className="px-6 py-4 text-gray-500 text-sm">
                                        {row.due}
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

