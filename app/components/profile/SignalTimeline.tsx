import { Company } from '@/app/types';

function signalBadgeClass(type: string) {
    if (type.includes('Talent')) return 'bg-emerald-500/10 text-emerald-500';
    if (type.includes('Funding')) return 'bg-[#137fec]/10 text-[#137fec]';
    if (type.includes('IP')) return 'bg-purple-500/10 text-purple-500';
    if (type.includes('Partnership')) return 'bg-amber-500/10 text-amber-500';
    if (type.includes('Product')) return 'bg-teal-500/10 text-teal-500';
    if (type.includes('Regulatory') || type.includes('Compliance')) return 'bg-orange-500/10 text-orange-500';
    if (type.includes('Clinical')) return 'bg-red-500/10 text-red-500';
    return 'bg-gray-500/10 text-gray-400';
}

export default function SignalTimeline({ company }: { company: Company }) {
    return (
        <div className="rounded-xl bg-[#1a222c] p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">timeline</span>
                    Signal Timeline
                </h3>
                <button className="text-xs font-medium text-[#137fec] hover:text-blue-400 transition-colors">View All</button>
            </div>

            <div className="relative pl-4 border-l border-slate-700 space-y-8">
                {company.signals.map((signal, idx) => (
                    <div key={idx} className="relative group">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-[#137fec] bg-[#101922] group-hover:bg-[#137fec] transition-colors" />
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                            <div>
                                <p className="text-sm text-slate-500 font-mono mb-1">{signal.date}</p>
                                <h4 className="text-base font-semibold text-white">{signal.title}</h4>
                                <p className="text-sm text-slate-400 mt-1">{signal.desc}</p>
                            </div>
                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium mt-2 sm:mt-0 whitespace-nowrap self-start ${signalBadgeClass(signal.type)}`}>
                                {signal.type}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
