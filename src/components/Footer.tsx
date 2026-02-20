import Link from "next/link";
import { LayoutGrid, Twitter, Github } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-border-light bg-background py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <LayoutGrid className="w-5 h-5 text-text-primary" />
                    <span className="font-semibold text-sm tracking-tight text-white">
                        SyncFlo <span className="text-zinc-500 font-normal">Aviso</span>
                    </span>
                </div>

                <div className="text-zinc-600 text-xs font-medium">
                    &copy; {new Date().getFullYear()} SyncFlo AI. All rights reserved.
                </div>

                <div className="flex gap-6">
                    <Link href="#" className="text-zinc-600 hover:text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-zinc-600 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
