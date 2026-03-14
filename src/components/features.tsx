"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users,
    Wallet,
    Bell,
    Smartphone,
    ShieldCheck,
    Receipt
} from "lucide-react";

const features = [
    {
        title: "Group Management",
        description: "Create groups for trips, roommates, or dinner circles. Everyone stays sync'd.",
        icon: Users,
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        title: "Multi-Currency support",
        description: "Travel often? Manage expenses in any currency and we'll handle the conversion.",
        icon: Wallet,
        color: "bg-green-500/10 text-green-500",
    },
    {
        title: "Instant Settle Up",
        description: "One-click settlements through integrated payment platforms. No manual entry.",
        icon: Receipt,
        color: "bg-purple-500/10 text-purple-500",
    },
    {
        title: "Real-time Notifications",
        description: "Get notified immediately when someone adds an expense or pays you back.",
        icon: Bell,
        color: "bg-orange-500/10 text-orange-500",
    },
    {
        title: "Cloud Backup",
        description: "Your data is securely stored and accessible from any device, anywhere.",
        icon: ShieldCheck,
        color: "bg-indigo-500/10 text-indigo-500",
    },
    {
        title: "Mobile Ready",
        description: "Add expenses on the go with our lightning fast web app and mobile companion.",
        icon: Smartphone,
        color: "bg-rose-500/10 text-rose-500",
    },
];

export function Features() {
    return (
        <section id="features" className="bg-muted/30 py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to split better</h2>
                    <p className="mt-4 text-muted-foreground">Stop chasing payments and start living life.</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, idx) => (
                        <Card key={idx} className="group overflow-hidden border-none transition-all hover:-translate-y-1 hover:shadow-xl">
                            <CardHeader>
                                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${feature.color} transition-transform group-hover:scale-110`}>
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
