export default function LoadingState() {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-[#0f151b] border border-slate-700/50 p-6">
            {/* Animated shimmer overlay */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-slate-500 animate-spin text-[20px]">sync</span>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide">
                    Processing with AI...
                </h3>
            </div>

            <div className="space-y-4">
                {/* Skeleton lines */}
                <div className="h-5 bg-slate-800 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-slate-800 rounded w-full animate-pulse" />
                <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse" />
                <div className="h-4 bg-slate-800 rounded w-4/5 animate-pulse" />

                <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="h-24 bg-slate-800 rounded-lg animate-pulse" />
                    <div className="h-24 bg-slate-800 rounded-lg animate-pulse" />
                    <div className="h-24 bg-slate-800 rounded-lg animate-pulse" />
                    <div className="h-24 bg-slate-800 rounded-lg animate-pulse" />
                </div>

                <div className="h-4 bg-slate-800 rounded w-2/3 animate-pulse mt-4" />
                <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-6 w-20 bg-slate-800 rounded-full animate-pulse" />
                    ))}
                </div>
            </div>
        </div>
    );
}
