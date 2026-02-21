"use client";

import { motion } from "framer-motion";
import { FolderOpen, Folder, Download, Instagram, Search, Copy } from "lucide-react";

export default function Showcase() {
    return (
        <section id="product" className="py-12 relative z-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-surface rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-black relative border border-white/5"
                >

                    {/* Sidebar */}
                    <div className="w-full md:w-64 border-r border-border-light p-5 hidden md:flex flex-col bg-surface-hover/30">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                        </div>
                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Projects</div>
                        <div className="space-y-1">
                            <div className="bg-white/5 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-3 border border-white/5">
                                <FolderOpen className="w-4 h-4 text-accent" /> Fall Collection
                            </div>
                            <div className="text-zinc-500 px-3 py-2 rounded-lg hover:bg-white/5 hover:text-zinc-300 text-sm font-medium flex items-center gap-3 transition-colors cursor-pointer">
                                <Folder className="w-4 h-4 text-zinc-600" /> Landing Page Test
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 p-6 md:p-10 bg-surface">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 border-b border-border-light gap-4">
                            <div>
                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                    Fall Collection Assets <span className="px-2 py-0.5 rounded text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-wider font-bold">Generated</span>
                                </h3>
                                <p className="text-text-secondary mt-1 font-mono text-xs">Source: syncflo.xyz/fall-promo</p>
                            </div>
                            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium text-white transition-colors flex items-center gap-2">
                                <Download className="w-4 h-4" />
                                Export Campaign
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Visual Ad Mock */}
                            <div className="bg-surface-hover rounded-2xl p-5 border border-border-light hover:border-white/20 transition-colors group">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                                        <Instagram className="w-4 h-4 text-accent" /> High-Converting Static Ad
                                    </div>
                                    <Download className="w-4 h-4 text-zinc-500 hover:text-white cursor-pointer transition" />
                                </div>
                                {/* Image Container */}
                                <div className="w-full aspect-square bg-black rounded-xl border border-white/5 relative overflow-hidden mb-4">
                                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Generated visual" />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <p className="text-white font-semibold text-sm leading-tight">Elevate your ad creative.</p>
                                        <p className="text-zinc-400 text-xs mt-1">Try Aviso for free today.</p>
                                    </div>
                                </div>
                                <div className="bg-black/50 border border-white/5 rounded-lg p-3">
                                    <p className="text-xs text-zinc-400 leading-relaxed"><span className="text-white font-medium">Caption:</span> Stop drowning in manual ad creation. Aviso automates your entire creative pipeline in seconds. No designers required. Link in bio to start your free trial. 👇✨</p>
                                </div>
                            </div>

                            {/* Text Ad Mock */}
                            <div className="bg-surface-hover rounded-2xl p-5 border border-border-light flex flex-col hover:border-white/20 transition-colors">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                                        <Search className="w-4 h-4 text-primary" /> UGC Video Script & Copy
                                    </div>
                                </div>

                                <div className="space-y-6 flex-1">
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Video Hooks</p>
                                            <span className="text-xs font-mono text-zinc-600">3 Variations</span>
                                        </div>
                                        <div className="space-y-2">
                                            {[
                                                "Stop scrolling! You need to see this.",
                                                "Here is my secret for going viral...",
                                                "I tested the best AI ad generator..."
                                            ].map((text, i) => (
                                                <div key={i} className="bg-black/40 text-primary/80 text-sm px-3 py-2.5 rounded-lg border border-white/5 font-medium flex justify-between items-center group">
                                                    {text} <Copy className="w-3.5 h-3.5 text-zinc-600 group-hover:text-primary cursor-pointer" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 mb-2 font-medium uppercase tracking-wider">Primary Text</p>
                                        <div className="text-sm text-zinc-400 bg-black/40 px-4 py-3 rounded-lg border border-white/5 leading-relaxed">
                                            Generate UGC videos and static ads instantly from any product URL. Join modern growth teams boosting ROAS without lifting a finger. Setup takes seconds.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
