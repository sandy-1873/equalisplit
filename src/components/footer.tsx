import Link from "next/link";
import { Heart } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-background py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <Heart className="h-5 w-5 fill-current" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">
                                Equalisplit
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Simplifying expense splitting for friends, roommates, and travelers worldwide.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Product</h3>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Features</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Mobile App</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Company</h3>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Blog</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Legal</h3>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms</Link></li>
                            <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} Equalisplit. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-muted-foreground hover:text-foreground">
                            Twitter
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-foreground">
                            GitHub
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-foreground">
                            Instagram
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
