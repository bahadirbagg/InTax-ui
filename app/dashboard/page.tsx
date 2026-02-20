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

export default function DashboardPage() {
    return (
        <div className="space-y-10">

            {/* TOP SUMMARY */}
            <div className="grid gap-6 md:grid-cols-3">
                {[
                    { title: "Active Campaigns", value: "18" },
                    { title: "Team Utilization", value: "74%" },
                    { title: "Monthly Revenue", value: "$842K" },
                ].map((item, i) => (
                    <Card
                        key={i}
                        className="bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition"
                    >
                        <CardContent className="p-6">
                            <p className="text-sm text-gray-500">{item.title}</p>
                            <h2 className="text-3xl font-semibold mt-2 text-gray-800">
                                {item.value}
                            </h2>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* TABLE */}
            <Card className="rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                <CardHeader className="px-6 py-5 border-b border-gray-200 bg-gray-50/60">
                    <CardTitle className="text-lg font-semibold text-gray-800">
                        Ongoing Initiatives
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-gray-50 text-gray-500">
                            <TableRow>
                                <TableHead className="px-6 py-3">Initiative</TableHead>
                                <TableHead className="px-6 py-3">Progress</TableHead>
                                <TableHead className="px-6 py-3">Priority</TableHead>
                                <TableHead className="px-6 py-3">Due Date</TableHead>
                                <TableHead className="px-6 py-3">Owner</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {[
                                {
                                    name: "Platform Migration",
                                    progress: "Stable",
                                    priority: "High",
                                    due: "12 Mar 2026",
                                    owner: "Daniel Kim",
                                    active: true,
                                },
                                {
                                    name: "UX Improvement Sprint",
                                    progress: "At Risk",
                                    priority: "Medium",
                                    due: "28 Mar 2026",
                                    owner: "Emma Wilson",
                                },
                                {
                                    name: "Cloud Infrastructure Upgrade",
                                    progress: "Delayed",
                                    priority: "Critical",
                                    due: "05 Apr 2026",
                                    owner: "Liam Chen",
                                },
                            ].map((row, i) => (
                                <TableRow
                                    key={i}
                                    className={`${row.active
                                        ? "bg-indigo-50/50"
                                        : "hover:bg-gray-50"
                                        }`}
                                >
                                    <TableCell className="px-6 py-4 font-medium text-gray-800">
                                        {row.name}
                                    </TableCell>

                                    <TableCell className="px-6 py-4">
                                        <ProgressBadge status={row.progress} />
                                    </TableCell>

                                    <TableCell className="px-6 py-4">
                                        <PriorityBadge level={row.priority} />
                                    </TableCell>

                                    <TableCell className="px-6 py-4 text-gray-600">
                                        {row.due}
                                    </TableCell>

                                    <TableCell className="px-6 py-4 text-gray-600">
                                        {row.owner}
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

function ProgressBadge({ status }: { status: string }) {
    switch (status) {
        case "Stable":
            return <Badge className="bg-blue-100 text-blue-700">{status}</Badge>
        case "At Risk":
            return <Badge className="bg-amber-100 text-amber-700">{status}</Badge>
        case "Delayed":
            return <Badge className="bg-rose-100 text-rose-700">{status}</Badge>
        default:
            return <Badge>{status}</Badge>
    }
}

function PriorityBadge({ level }: { level: string }) {
    switch (level) {
        case "Critical":
            return <Badge className="bg-purple-100 text-purple-700">{level}</Badge>
        case "High":
            return <Badge className="bg-indigo-100 text-indigo-700">{level}</Badge>
        case "Medium":
            return <Badge className="bg-gray-200 text-gray-700">{level}</Badge>
        default:
            return <Badge>{level}</Badge>
    }
}
