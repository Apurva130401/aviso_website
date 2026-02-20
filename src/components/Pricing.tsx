"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const pricingPlans = [
    {
        name: "Starter",
        price: "$0",
        description: "Perfect for testing the waters.",
        features: [
            "5 URL generations / month",
            "Text ad copy (FB, Google)",
            "Standard resolution images",
        ],
        cta: "Get Started",
        href: "https://aviso.syncflo.xyz/signup",
        popular: false,
    },
    {
        name: "Pro Marketer",
        price: "$29",
        description: "Everything you need to scale.",
        features: [
            "100 URL generations / month",
            "Multi-platform text & visual variations",
            "High-resolution 4K exports",
            "Brand tone matching",
        ],
        cta: "Start 14-Day Free Trial",
        href: "https://aviso.syncflo.xyz/signup",
        popular: true,
    },
    {
        name: "Agency",
        price: "$99",
        description: "For high-volume growth teams.",
        features: [
            "Unlimited URL generations",
            "Custom AI models & team sharing",
            "Direct ad network integration",
            "Dedicated success manager",
        ],
        cta: "Contact Sales",
        href: "mailto:sales@syncflo.xyz",
        popular: false,
    },
];

export default function Pricing() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className={cn(
                        "bg-surface rounded-3xl p-8 border border-border-light hover:border-white/10 transition-all flex flex-col relative",
                        plan.popular && "bg-surface-hover border-accent/30 shadow-2xl shadow-accent/10 transform md:-translate-y-4"
                    )}
                >
                    {plan.popular && (
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-accent to-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                            Most Popular
                        </div>
                    )}
                    <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                    <p className="text-sm text-zinc-500 mb-6">{plan.description}</p>
                    <div className="mb-6 flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-zinc-500">/mo</span>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                        {plan.features.map((feature, j) => (
                            <li key={j} className="flex items-start gap-3 text-sm text-zinc-400">
                                <CheckCircle2 className={cn("w-4 h-4 mt-0.5", plan.popular ? "text-accent" : "text-zinc-600")} />
                                {feature}
                            </li>
                        ))}
                    </ul>
                    <Link
                        href={plan.href}
                        className={cn(
                            "w-full py-3 rounded-full font-semibold text-sm transition-colors text-center",
                            plan.popular
                                ? "bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                : "bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                        )}
                    >
                        {plan.cta}
                    </Link>
                </motion.div>
            ))}
        </div>
    );
}
