"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">Settings</h1>
                <p className="text-gray-500 text-sm mt-1">Manage your account settings and billing preferences.</p>
            </div>

            <Tabs defaultValue="company" className="w-full">
                <TabsList className="bg-gray-100 rounded-xl p-1 mb-6">
                    <TabsTrigger value="company" className="rounded-lg data-[state=active]:shadow-sm">Company Profile</TabsTrigger>
                    <TabsTrigger value="billing" className="rounded-lg data-[state=active]:shadow-sm">Billing Details</TabsTrigger>
                    <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:shadow-sm">Notifications</TabsTrigger>
                </TabsList>

                <TabsContent value="company">
                    <Card className="rounded-3xl border border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Company Information</CardTitle>
                            <CardDescription>This information will appear on your invoices.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Company Name</label>
                                <Input defaultValue="Celoxis Billing Inc." className="rounded-xl border-gray-200 focus-visible:ring-black" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Email Address</label>
                                <Input defaultValue="billing@celoxis.com" type="email" className="rounded-xl border-gray-200 focus-visible:ring-black" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Business Address</label>
                                <Input defaultValue="123 Financial District, Suite 100" className="rounded-xl border-gray-200 focus-visible:ring-black" />
                            </div>
                            <Button className="mt-4 bg-black text-white hover:bg-gray-800 rounded-xl">Save Changes</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="billing">
                    <Card className="rounded-3xl border border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Payment Methods</CardTitle>
                            <CardDescription>Connect bank accounts or credit cards to receive payments.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="p-4 border border-gray-200 rounded-2xl flex justify-between items-center mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-6 bg-blue-100 rounded flex items-center justify-center text-blue-600 font-bold text-xs">VISA</div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800">Visa ending in 4242</p>
                                        <p className="text-xs text-gray-500">Expires 12/26</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" className="rounded-lg">Edit</Button>
                            </div>
                            <Button variant="outline" className="w-full rounded-xl border-dashed border-2">
                                + Add Payment Method
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications">
                    <Card className="rounded-3xl border border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Email Preferences</CardTitle>
                            <CardDescription>Choose what updates you want to receive.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm text-gray-800">Invoice Paid</p>
                                    <p className="text-xs text-gray-500">Receive an email when a client pays an invoice.</p>
                                </div>
                                <div className="w-10 h-6 bg-black rounded-full flex items-center justify-end p-1">
                                    <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm text-gray-800">Invoice Overdue</p>
                                    <p className="text-xs text-gray-500">Receive an email when an invoice becomes overdue.</p>
                                </div>
                                <div className="w-10 h-6 bg-black rounded-full flex items-center justify-end p-1">
                                    <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
