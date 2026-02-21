"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTA() {
    return (
        <section className="py-32 relative z-10 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-accent/10 pointer-events-none" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 text-glow"
                >
                    Supercharge your sales <br />with AI video ads.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto"
                >
                    Join the modern growth teams using Aviso to turn URLs into profitable ad campaigns in seconds.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex flex-col sm:flex-row justify-center gap-4"
                >
                    <Link href="https://aviso.syncflo.xyz/signup" className="bg-white text-black hover:bg-zinc-200 px-8 py-3.5 rounded-full font-semibold text-sm transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        Start Generating Free
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
