"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 top-6 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="max-w-5xl mx-auto glass rounded-full px-6 py-3 flex justify-between items-center shadow-2xl shadow-black/50"
            >
                <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform">
                        <LayoutGrid className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-semibold text-sm tracking-tight text-white">
                        SyncFlo <span className="text-text-secondary font-normal">Aviso</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/#product" className="text-xs font-medium text-text-secondary hover:text-white transition-colors">
                        Product
                    </Link>
                    <Link href="/features" className="text-xs font-medium text-text-secondary hover:text-white transition-colors">
                        Features
                    </Link>
                    <Link href="/pricing" className="text-xs font-medium text-text-secondary hover:text-white transition-colors">
                        Pricing
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="https://aviso.syncflo.xyz/login"
                        className="text-xs font-medium text-text-secondary hover:text-white transition-colors hidden sm:block"
                    >
                        Sign In
                    </Link>
                    <Link
                        href="https://aviso.syncflo.xyz/signup"
                        className="bg-white text-black hover:bg-zinc-200 px-5 py-2 rounded-full font-semibold text-xs transition-colors flex items-center gap-2"
                    >
                        Start Generating
                    </Link>
                </div>
            </motion.div>
        </nav>
    );
}
