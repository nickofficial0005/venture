import { EnrichmentResult } from '@/app/types';

interface AIResultCardProps {
    result: EnrichmentResult;
    companyName: string;
}

export default function AIResultCard({ result, companyName }: AIResultCardProps) {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-[#0f151b] border border-primary/20 ai-glow-border p-1">
            {/* Header Bar */}
            <div className="bg-gradient-to-r from-[#137fec]/10 to-transparent p-4 flex items-center justify-between border-b border-white/5 rounded-t-xl">
                <div className="flex items-center gap-3">
                    <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#137fec] opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#137fec]" />
                    </div>
                    <h2 className="text-base font-bold text-white tracking-wide uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#137fec] text-[20px]">auto_awesome</span>
                        Live Enrichment
                    </h2>
                </div>
                <span className="text-xs font-medium text-[#137fec] bg-[#137fec]/10 px-3 py-1 rounded-full border border-[#137fec]/20">
                    AI Confidence: {result.aiConfidence}%
                </span>
            </div>

            <div className="p-6 md:p-8 space-y-8">
                {/* Executive Summary */}
                <div className="flex gap-4 items-start">
                    <div className="w-1 self-stretch rounded-full bg-gradient-to-b from-[#137fec] to-transparent opacity-80" />
                    <div className="flex-1 space-y-3">
                        <h3 className="text-xl font-bold text-white">Executive Summary</h3>
                        <p className="text-slate-300 leading-relaxed text-base md:text-lg">{result.summary}</p>
                    </div>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* What They Do & Derived Signals */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* What They Do */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                            What they do
                        </h4>
                        <ul className="space-y-3">
                            {result.whatTheyDo.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 group">
                                    <span className="mt-1 text-[#137fec] material-symbols-outlined text-[18px]">arrow_right_alt</span>
                                    <span className="text-slate-300 text-sm group-hover:text-white transition-colors">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Derived Signals */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">radar</span>
                            Derived Signals
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            {result.derivedSignals.map((signal, i) => (
                                <div
                                    key={i}
                                    className="bg-[#25313d]/50 p-3 rounded-lg border border-white/5 hover:border-[#137fec]/40 transition-colors group"
                                >
                                    <div className="text-[#137fec] mb-2 bg-[#137fec]/10 w-fit p-1.5 rounded-md group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-[20px]">{signal.icon}</span>
                                    </div>
                                    <p className="text-white text-sm font-bold">{signal.title}</p>
                                    <p className="text-slate-400 text-xs">{signal.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Keywords & Sources */}
                <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row gap-6 md:items-end justify-between">
                    <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Identified Topics</h4>
                        <div className="flex flex-wrap gap-2">
                            {result.keywords.map((kw) => (
                                <span
                                    key={kw}
                                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#137fec]/10 text-[#137fec] border border-[#137fec]/20 hover:bg-[#137fec]/20 cursor-default transition-colors"
                                >
                                    {kw}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="text-right shrink-0">
                        <p className="text-[10px] text-slate-500 font-mono mb-1">DATA SOURCES ANALYZED</p>
                        <div className="flex items-center gap-2 justify-end text-xs text-slate-400">
                            {result.sources.map((src, i) => (
                                <span key={i} className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[14px]">link</span>
                                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#137fec] transition-colors truncate max-w-[120px]">
                                        {new URL(src.url).hostname}
                                    </a>
                                </span>
                            ))}
                            <span>•</span>
                            <span className="text-[#137fec] font-medium">
                                {new Date(result.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
