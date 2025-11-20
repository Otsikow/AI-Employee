"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BusinessConfig, Appointment, Service } from "@/lib/types";
import { Calendar, Clock, Settings, Users, Save, Plus, Trash2, ArrowLeft } from "lucide-react";
import { getDashboardData, updateBusinessConfig, addService, deleteService } from "../actions";
import { RevenueChart } from "@/components/revenue-chart";

export default function Dashboard() {
    const [config, setConfig] = useState<BusinessConfig | null>(null);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [isSaving, setIsSaving] = useState(false);

    // Service Form State
    const [newService, setNewService] = useState({ name: "", price: 0, duration: 30 });
    const [isAddingService, setIsAddingService] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        const data = await getDashboardData();
        setConfig(data.config);
        setAppointments(data.appointments);
    }

    const handleSaveConfig = async () => {
        if (!config) return;
        setIsSaving(true);
        await updateBusinessConfig(config);
        setIsSaving(false);
    };

    const handleAddService = async () => {
        setIsAddingService(true);
        await addService(newService);
        setNewService({ name: "", price: 0, duration: 30 });
        await loadData(); // Refresh
        setIsAddingService(false);
    };

    const handleDeleteService = async (id: string) => {
        if (confirm("Are you sure?")) {
            await deleteService(id);
            await loadData();
        }
    };

    if (!config) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                <header className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <a href="/">
                                <ArrowLeft className="h-5 w-5" />
                            </a>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">AI Employee Dashboard</h1>
                            <p className="text-muted-foreground">Manage your AI receptionist and business settings.</p>
                        </div>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="/demo">Open Live Demo</a>
                    </Button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Stats Cards */}
                    <Card
                        className="cursor-pointer hover:border-primary/50 transition-all hover:-translate-y-1"
                        onClick={() => document.getElementById('appointments')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Appointments</CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{appointments.length}</div>
                            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card
                        className="cursor-pointer hover:border-primary/50 transition-all hover:-translate-y-1"
                        onClick={() => alert("Detailed interaction analytics coming soon!")}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">AI Interactions</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+2350</div>
                            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card
                        className="cursor-pointer hover:border-primary/50 transition-all hover:-translate-y-1"
                        onClick={() => alert("Time savings report coming soon!")}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">124h</div>
                            <p className="text-xs text-muted-foreground">Avg 5min per call</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1">
                    <RevenueChart />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Configuration Section */}
                    <Card className="glass-panel">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="h-5 w-5" />
                                AI Configuration
                            </CardTitle>
                            <CardDescription>Customize how your AI employee behaves.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Business Name</label>
                                <Input
                                    value={config.name}
                                    onChange={(e) => setConfig({ ...config, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Tone</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={config.tone}
                                    onChange={(e) => setConfig({ ...config, tone: e.target.value as any })}
                                >
                                    <option value="professional">Professional</option>
                                    <option value="friendly">Friendly</option>
                                    <option value="humorous">Humorous</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Knowledge Base</label>
                                <textarea
                                    className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={config.knowledgeBase}
                                    onChange={(e) => setConfig({ ...config, knowledgeBase: e.target.value })}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Enter your business hours, location, policies, and any other info the AI should know.
                                </p>
                            </div>
                            <Button onClick={handleSaveConfig} disabled={isSaving}>
                                {isSaving ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Integrations Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Integrations</CardTitle>
                            <CardDescription>Connect your tools to automate workflows.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="flex items-center gap-2 font-bold text-xl">
                                    <img src="/icon.png" alt="AI Employee Logo" className="w-8 h-8 rounded-lg" />
                                    <span>Employee</span>
                                </div>
                                <div>
                                    <div className="font-medium">Google Workspace</div>
                                    <div className="text-xs text-muted-foreground">Calendar & Sheets</div>
                                </div>
                                {config.googleAccessToken ? (
                                    <Button variant="outline" className="text-green-600 border-green-200 bg-green-50" disabled>
                                        Connected
                                    </Button>
                                ) : (
                                    <Button variant="outline" onClick={() => window.location.href = '/api/auth/google'}>
                                        Connect Google
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        {/* Service Management */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Services</CardTitle>
                                <CardDescription>Manage the services your AI can book.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    {config.services.map((service) => (
                                        <div key={service.id} className="flex items-center justify-between p-3 border rounded-md bg-background/50">
                                            <div>
                                                <div className="font-medium">{service.name}</div>
                                                <div className="text-xs text-muted-foreground">${service.price} • {service.duration} mins</div>
                                            </div>
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteService(service.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t grid gap-4">
                                    <div className="grid grid-cols-2 gap-2">
                                        <Input
                                            placeholder="Service Name"
                                            value={newService.name}
                                            onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                        />
                                        <Input
                                            type="number"
                                            placeholder="Price"
                                            value={newService.price}
                                            onChange={(e) => setNewService({ ...newService, price: parseFloat(e.target.value) })}
                                        />
                                    </div>
                                    <Button onClick={handleAddService} disabled={isAddingService}>
                                        <Plus className="mr-2 h-4 w-4" /> Add Service
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Appointments */}
                        <Card id="appointments">
                            <CardHeader>
                                <CardTitle>Recent Appointments</CardTitle>
                                <CardDescription>Bookings made by your AI employee.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {appointments.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">No appointments yet.</p>
                                    ) : (
                                        appointments.map((apt) => (
                                            <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div>
                                                    <p className="font-medium">{apt.customerName}</p>
                                                    <p className="text-sm text-muted-foreground">{apt.customerPhone}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-medium">
                                                        {new Date(apt.date).toLocaleDateString()}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
