"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
            {/* Background Blobs */}
            <div className="absolute top-0 -z-10 h-full w-full opacity-50">
                <div className="absolute top-1/2 left-1/4 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
                <div className="absolute top-1/3 right-1/4 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-accent/20 blur-[140px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground backdrop-blur-sm animate-in fade-in slide-in-from-bottom-3 duration-1000">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span>Smartest way to split bills</span>
                    </div>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                        Split bills with <br />
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            Zero Drama.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-[600px] text-lg text-muted-foreground md:text-xl">
                        From group dinners to shared rent, Equalisplit tracks everything so you can focus on building relationships, not spreadsheets.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <Button size="lg" className="h-12 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-105">
                            Build your first group <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 rounded-full px-8 text-base font-semibold backdrop-blur-sm transition-all hover:scale-105">
                            Watch Demo
                        </Button>
                    </div>

                    <div className="mt-16 flex items-center justify-center gap-8 text-muted-foreground grayscale transition-all hover:grayscale-0">
                        <div className="h-8 w-24 bg-foreground/10 rounded-md animate-pulse" />
                        <div className="h-8 w-24 bg-foreground/10 rounded-md animate-pulse" />
                        <div className="h-8 w-24 bg-foreground/10 rounded-md animate-pulse" />
                    </div>
                </div>
            </div>
        </section>
    );
}
