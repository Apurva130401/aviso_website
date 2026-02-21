"use client";

import { motion } from "framer-motion";
import { ArrowRight, Link as LinkIcon } from "lucide-react";

export default function Hero() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = "https://aviso.syncflo.xyz/login";
    };

    return (
        <section className="relative pt-48 pb-20 lg:pt-56 lg:pb-32 z-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">



                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6 text-glow"
                >
                    Let AI create UGC videos, static ads, and <span className="text-gradient-primary">launch-ready</span> campaigns.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="mt-4 max-w-2xl mx-auto text-lg text-text-secondary mb-12 leading-relaxed"
                >
                    Paste your URL. Aviso's AI extracts your core message and generates platform-specific UGC videos, static ads, and ad copy in seconds.
                </motion.p>

                {/* Sleek Input Field */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="max-w-2xl mx-auto relative group"
                >
                    {/* Glowing background effect */}
                    <div className="absolute -inset-0.5 bg-linear-to-r from-accent to-primary rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

                    <form onSubmit={handleSubmit} className="relative bg-surface border border-white/10 p-1.5 rounded-full flex flex-col sm:flex-row items-center gap-2 shadow-2xl">
                        <div className="pl-4 hidden sm:flex text-zinc-500">
                            <LinkIcon className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="https://yourbrand.com/product"
                            className="w-full bg-transparent border-none py-3 px-4 sm:px-2 text-white placeholder-zinc-500 outline-none font-sans text-sm"
                        />
                        <button type="submit" className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-full font-semibold text-sm transition-colors whitespace-nowrap text-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                            Generate Ads
                        </button>
                    </form>
                    <p className="text-xs text-zinc-600 mt-4 font-mono">Press Enter ↵ to analyze URL</p>
                </motion.div>
            </div>
        </section>
    );
}
