import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background backdrop-blur-lg">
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
        </div>
    );
}
