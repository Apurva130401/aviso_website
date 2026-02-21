"use client";

import { useEffect, useState, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function GlobalLoaderContent() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // When the route changes, we hide the loader.
        setIsLoading(false);
    }, [pathname, searchParams]);

    // To intercept clicks on Next.js Links globally and show the loader
    useEffect(() => {
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.currentTarget as HTMLAnchorElement;
            const href = target.href;
            const currentUrl = window.location.href;

            // If it's a link to another page on the same domain
            if (href && href !== currentUrl && href.startsWith(window.location.origin)) {
                // Ignore hash links or target="_blank"
                if (!href.includes('#') && target.target !== "_blank") {
                    setIsLoading(true);
                }
            }
        };

        // Attach to all links
        const links = document.querySelectorAll('a');
        links.forEach(link => link.addEventListener('click', handleAnchorClick));

        return () => {
            links.forEach(link => link.removeEventListener('click', handleAnchorClick));
        };
    }, [pathname]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[99999] bg-background flex flex-col items-center justify-center"
                >
                    {/* Ambient Background Glow */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[30vw] h-[30vw] bg-primary/10 rounded-full blur-[120px]" />
                        <div className="w-[30vw] h-[30vw] bg-accent/10 rounded-full blur-[120px] ml-[-10vw]" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center gap-6">
                        <div className="relative flex items-center justify-center w-16 h-16">
                            {/* Outer rings */}
                            <div className="absolute inset-0 rounded-full border border-white/5" />
                            <div className="absolute inset-2 rounded-full border border-white/5" />

                            {/* Spinner */}
                            <Loader2 className="w-8 h-8 text-primary animate-spin" />

                            {/* Center glow effect */}
                            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150 animate-pulse" />
                        </div>

                        <div className="flex flex-col items-center gap-1 mt-2 tracking-widest font-mono">
                            <div className="text-white text-sm tracking-[0.3em] font-bold">AVISO</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Loading Sequence</div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function GlobalLoader() {
    return (
        <Suspense fallback={null}>
            <GlobalLoaderContent />
        </Suspense>
    );
}
