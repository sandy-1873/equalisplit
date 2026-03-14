"use client";


import { Hero } from "./hero";
import { Features } from "./features";
import { Footer } from "./footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function LandingPage() {
    return (
        <div className="flex min-h-screen flex-col">

            <main className="flex-1">
                <Hero />
                <Features />

                {/* CTA Section */}
                <section className="relative overflow-hidden py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="relative z-10 rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground shadow-2xl">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Ready to stop counting pennies?</h2>
                            <p className="mx-auto mt-6 max-w-[600px] text-lg text-primary-foreground/80">
                                Join thousands of friends already using Equalisplit to manage their group expenses seamlessly.
                            </p>
                            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                                <Button size="lg" variant="secondary" className="h-12 rounded-full px-8 text-base font-semibold shadow-xl">
                                    Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                                <Button size="lg" variant="outline" className="h-12 border-primary-foreground/20 bg-transparent rounded-full px-8 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10">
                                    Talk to Sales
                                </Button>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
                            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-black/10 blur-3xl" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
