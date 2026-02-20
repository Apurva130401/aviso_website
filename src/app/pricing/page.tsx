"use client";

import { motion } from "framer-motion";
import Pricing from "@/components/Pricing";

export default function PricingPage() {
    return (
        <div className="pt-40 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight text-glow"
                    >
                        Simple, transparent pricing.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-lg text-text-secondary max-w-2xl mx-auto"
                    >
                        Start for free, upgrade when you're ready to scale your campaigns.
                    </motion.p>
                </div>

                <Pricing />

                <div className="mt-40 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        {[
                            { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time from your dashboard." },
                            { q: "What is a URL generation?", a: "Each time you provide a URL and we generate ad copy and visuals, it counts as one generation." },
                            { q: "Do you offer custom plans?", a: "Absolutely. Contact our sales team for tailored agency or enterprise solutions." },
                            { q: "Which ad platforms are supported?", a: "Currently we support Facebook, Instagram, Google Search, and LinkedIn." }
                        ].map((item, i) => (
                            <div key={i}>
                                <h4 className="text-white font-medium mb-2">{item.q}</h4>
                                <p className="text-zinc-500 text-sm leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
