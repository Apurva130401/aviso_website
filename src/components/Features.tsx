"use client";

import { motion } from "framer-motion";
import { ScanEye, Image as ImageIcon, LayoutGrid } from "lucide-react";

const features = [
    {
        title: "Contextual Extraction",
        description: "Aviso doesn't just scrape text. It understands the underlying value proposition of your landing page and translates it into high-converting psychological hooks.",
        icon: ScanEye,
    },
    {
        title: "Generative Visuals",
        description: "Generate breathtaking, on-brand imagery that perfectly matches your copy. Output in perfect aspect ratios for Feeds, Stories, and Display Networks instantly.",
        icon: ImageIcon,
    },
    {
        title: "A/B Testing Ready",
        description: "Never launch just one ad. Aviso automatically generates 3-5 variations of both copy and imagery so you can test, iterate, and find the winning combination faster.",
        icon: LayoutGrid,
    },
];

export default function Features() {
    return (
        <section id="features" className="py-32 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight text-glow"
                    >
                        Built for speed and scale.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-lg text-text-secondary max-w-2xl mx-auto"
                    >
                        Aviso acts as your senior copywriter and lead designer, working in perfect synchronization the moment you drop a link.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="bg-surface rounded-3xl p-8 border border-border-light hover:border-white/10 transition-colors group relative overflow-hidden"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white/10 group-hover:scale-110 transition-all">
                                <feature.icon className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                {feature.description}
                            </p>

                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
