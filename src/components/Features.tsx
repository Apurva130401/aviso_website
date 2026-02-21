"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle, LayoutTemplate, MousePointerClick, BarChart3, Presentation } from "lucide-react";

const withoutAviso = [
    "Thinking of ad copy formats takes hours",
    "Searching for designers & paying high fees",
    "Spending days on A/B testing setup",
    "Lack of cohesive visuals and copy",
    "Manual editing of every single ad format"
];

const withAviso = [
    "Instantly extract psychological hooks from URLs",
    "Generate stunning, brand-aligned UGC & static ads",
    "Automated A/B testing variations in seconds",
    "Perfect cohesion between ad copy and creatives",
    "Drag & drop layouts optimized for high ROAS"
];

const bentoFeatures = [
    {
        title: "100+ Proven Templates",
        description: "Choose from an ever-growing library of high-converting templates for any platform.",
        icon: LayoutTemplate,
        colSpan: "md:col-span-2",
        color: "text-primary"
    },
    {
        title: "Drag & Drop Editing",
        description: "Fine-tune AI-generated content with a seamless built-in canvas editor.",
        icon: MousePointerClick,
        colSpan: "md:col-span-1",
        color: "text-accent"
    },
    {
        title: "Smart AI Campaigns",
        description: "Launch campaigns instantly across Facebook, Instagram, Google Ads, and TikTok.",
        icon: Presentation,
        colSpan: "md:col-span-1",
        color: "text-accent"
    },
    {
        title: "AI-Optimized Ads",
        description: "AI continuously tweaks the copy and visuals based on real marketing frameworks.",
        icon: BarChart3,
        colSpan: "md:col-span-2",
        color: "text-primary"
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Comparison Section */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight text-glow"
                    >
                        Why upgrade your ad creation?
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32 max-w-5xl mx-auto">
                    {/* Without Aviso */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-surface/50 border border-border-light rounded-3xl p-8 lg:p-10"
                    >
                        <h3 className="text-2xl font-semibold text-white/50 mb-8 border-b border-border/50 pb-4">Making ads without AI</h3>
                        <ul className="space-y-6">
                            {withoutAviso.map((item, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <XCircle className="w-6 h-6 text-red-500/50 shrink-0 mt-0.5" />
                                    <span className="text-zinc-400">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* With Aviso */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-surface border border-primary/30 rounded-3xl p-8 lg:p-10 relative overflow-hidden group shadow-[0_0_40px_rgba(245,158,11,0.05)]"
                    >
                        {/* Glow */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <h3 className="text-2xl font-semibold text-white mb-8 border-b border-white/10 pb-4 relative z-10 flex items-center gap-2">
                            Making ads with Aviso AI
                            <span className="px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs ml-auto border border-primary/30">Fast & Easy</span>
                        </h3>
                        <ul className="space-y-6 relative z-10">
                            {withAviso.map((item, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                                    <span className="text-white font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Bento Grid */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 text-glow"
                    >
                        Everything you need to boost sales
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {bentoFeatures.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className={`bg-surface rounded-3xl p-8 border border-border-light hover:border-white/10 transition-colors group relative overflow-hidden ${feature.colSpan}`}
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white/10 group-hover:scale-110 transition-all">
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                                {feature.description}
                            </p>

                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full -mr-16 -mb-16 group-hover:bg-accent/10 transition-colors" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
