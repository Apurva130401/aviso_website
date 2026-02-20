"use client";

import { motion } from "framer-motion";
import {
    Zap,
    Brain,
    Palette,
    Settings,
    ArrowRight,
    CheckCircle2,
    MousePointerClick,
    Layers,
    Type,
    FileImage,
    Layout,
    Download,
    Cpu
} from "lucide-react";
import Link from "next/link";

export default function FeaturesPage() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    const coreFeatures = [
        {
            icon: <MousePointerClick className="w-6 h-6" />,
            title: "Instant URL-to-Campaign",
            description: "Simply paste any product page, blog, or landing page URL. Aviso's engine instantly analyzes the link without requiring manual creative briefs.",
            gradient: "from-amber-500/20 to-orange-500/20"
        },
        {
            icon: <Layers className="w-6 h-6" />,
            title: "A/B Testing Ready",
            description: "Never launch just one ad. Aviso automatically generates 3 to 5 variations of both ad copy and imagery, allowing marketers to test winning combinations faster.",
            gradient: "from-purple-500/20 to-pink-500/20"
        }
    ];

    const copywritingFeatures = [
        {
            icon: <Zap className="w-5 h-5" />,
            title: "Contextual Extraction",
            description: "Aviso understands the underlying value proposition of your landing page and translates it into high-converting hooks."
        },
        {
            icon: <Layout className="w-5 h-5" />,
            title: "Multi-Platform Formatting",
            description: "Perfectly formatted copy for Google Search Ads, Facebook Feeds, and Instagram Captions."
        },
        {
            icon: <Type className="w-5 h-5" />,
            title: "Brand Tone Matching",
            description: "Adapts generated copy to match your brand's existing voice and messaging style effortlessly."
        }
    ];

    const visualFeatures = [
        {
            icon: <FileImage className="w-5 h-5" />,
            title: "Context-Aware Imagery",
            description: "Generates breathtaking, on-brand image creatives that perfectly match the extracted copy."
        },
        {
            icon: <Layers className="w-5 h-5" />,
            title: "Auto-Resizing",
            description: "Outputs visuals in perfect aspect ratios: 1:1, 9:16, and Horizontal formats."
        },
        {
            icon: <Download className="w-5 h-5" />,
            title: "4K Resolution Exports",
            description: "Premium tiers support exporting up to 4K resolution images directly to your device."
        }
    ];

    return (
        <main className="min-h-screen pt-32 pb-20">
            {/* Hero Section */}
            <section className="relative px-4 sm:px-6 lg:px-8 mb-24 overflow-hidden">
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 mb-6"
                    >
                        <Settings className="w-4 h-4 text-accent animate-spin-slow" />
                        <span className="text-xs font-bold uppercase tracking-wider text-accent">Feature Deep Dive</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
                    >
                        Automate your <span className="text-gradient-primary">creative pipeline.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        Aviso acts as your senior copywriter and lead designer, turning any website link into a launch-ready campaign in seconds.
                    </motion.p>
                </div>
            </section>

            {/* Core Functionality */}
            <section className="px-4 sm:px-6 lg:px-8 mb-32">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            <Zap className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold text-white">Core Functionality</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {coreFeatures.map((feature, i) => (
                            <motion.div
                                key={i}
                                {...fadeIn}
                                transition={{ delay: i * 0.1 }}
                                className={`group p-8 rounded-3xl bg-surface border border-white/5 hover:border-white/10 transition-all relative overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_70%)] from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                                    <p className="text-zinc-400 leading-relaxed mb-6">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Copywriting & Generative Visuals */}
            <section className="px-4 sm:px-6 lg:px-8 mb-32">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Smart AI Copywriting */}
                    <motion.div {...fadeIn} className="bg-surface rounded-3xl p-8 border border-white/5">
                        <div className="flex items-center gap-3 mb-8">
                            <Brain className="w-6 h-6 text-accent" />
                            <h2 className="text-2xl font-bold text-white">Smart AI Copywriting</h2>
                        </div>
                        <div className="space-y-6">
                            {copywritingFeatures.map((f, i) => (
                                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                                        <p className="text-sm text-zinc-400 leading-relaxed">{f.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Generative Visuals */}
                    <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="bg-surface rounded-3xl p-8 border border-white/5">
                        <div className="flex items-center gap-3 mb-8">
                            <Palette className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold text-white">Generative Visuals</h2>
                        </div>
                        <div className="space-y-6">
                            {visualFeatures.map((f, i) => (
                                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                                        <p className="text-sm text-zinc-400 leading-relaxed">{f.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Workflow & Scaling */}
            <section className="px-4 sm:px-6 lg:px-8 mb-32">
                <div className="max-w-6xl mx-auto text-center px-8 py-16 rounded-3xl bg-linear-to-b from-surface-hover to-surface border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent opacity-50" />
                    <Cpu className="w-12 h-12 text-zinc-700 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-white mb-6">Workflow & Scaling</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        {[
                            { title: "Project Organization", text: "Clean dashboard to organize by project (e.g., 'Fall Collection')." },
                            { title: "One-Click Exporting", text: "Easily download all variations for your ad network accounts." },
                            { title: "Zero Designers", text: "Eliminate bottlenecks waiting on design teams to launch test campaigns." }
                        ].map((item, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
                                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {item.title}
                                </h4>
                                <p className="text-sm text-zinc-400 leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-4 text-center">
                <motion.div {...fadeIn} className="max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-8">Ready to supercharge your reach?</h2>
                    <Link
                        href="https://aviso.syncflo.xyz/signup"
                        className="inline-flex items-center gap-2 bg-white text-black hover:bg-zinc-200 px-8 py-4 rounded-full font-bold transition-all shadow-2xl"
                    >
                        Start Generating Now <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </section>
        </main>
    );
}
