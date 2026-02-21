"use client";

import { motion } from "framer-motion";
import { LinkIcon, Video, Image as ImageIcon, Rocket } from "lucide-react";

const steps = [
    {
        title: "Add the link to the product you want to sell",
        description: "Paste your product URL, and Aviso's AI extracts key product data for seamless ad creation. No website? Manually enter product details.",
        icon: LinkIcon,
        color: "from-accent/20 to-primary/20",
        iconColor: "text-primary"
    },
    {
        title: "Create viral UGC-style video ads with AI",
        description: "Select a product, choose from AI-driven templates, and let Aviso create high-engagement video ads with conversion-optimized copy.",
        icon: Video,
        color: "from-primary/20 to-accent/20",
        iconColor: "text-accent"
    },
    {
        title: "Generate high-converting static ads to drive sales",
        description: "Fine-tune AI-generated ad copy, visuals, and layouts with Aviso's built-in editor to ensure brand consistency and performance.",
        icon: ImageIcon,
        color: "from-accent/20 to-primary/20",
        iconColor: "text-primary"
    },
    {
        title: "Launch high-ROAS ad campaigns with AI",
        description: "Save and launch across Facebook, Instagram, Google Ads, and TikTok. AI continuously optimizes targeting, engagement, and ROAS.",
        icon: Rocket,
        color: "from-primary/20 to-accent/20",
        iconColor: "text-accent"
    }
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-glow"
                    >
                        How Aviso AI Works
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="text-lg text-text-secondary max-w-2xl mx-auto"
                    >
                        Your fully automated creative pipeline in four simple steps.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="relative group"
                        >
                            <div className="bg-surface border border-border-light rounded-3xl p-8 hover:border-white/10 transition-colors h-full relative overflow-hidden">
                                {/* Glow Effect */}
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${step.color} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full -mr-16 -mt-16`} />

                                <div className="flex flex-col h-full relative z-10">
                                    <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                                        <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                                    </div>

                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-xl font-bold text-white/20">0{index + 1}</span>
                                        <h3 className="text-xl font-semibold text-white leading-tight">{step.title}</h3>
                                    </div>

                                    <p className="text-zinc-400 text-sm leading-relaxed flex-grow">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {/* Connector line for desktop */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-[4.5rem] right-[-2rem] w-[4rem] border-t-2 border-dashed border-white/10 z-0" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
