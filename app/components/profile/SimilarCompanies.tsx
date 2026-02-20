import Link from 'next/link';
import { Company } from '@/app/types';
import { getSimilarCompanies } from '@/app/lib/data';

export default function SimilarCompanies({ company }: { company: Company }) {
    const similar = getSimilarCompanies(company.similarCompanies);

    if (similar.length === 0) return null;

    return (
        <div className="rounded-xl bg-[#1a222c] p-6 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4">Similar Companies</h3>
            <div className="space-y-3">
                {similar.map((c) => (
                    <Link
                        key={c.id}
                        href={`/companies/${c.id}`}
                        className="flex items-center justify-between p-3 rounded-lg border border-slate-700 hover:bg-slate-800/50 transition-colors cursor-pointer group"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded ${c.logoColor} flex items-center justify-center text-xs font-bold text-white`}>
                                {c.logoInitial}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white group-hover:text-[#137fec] transition-colors">{c.name}</p>
                                <p className="text-xs text-slate-500">{c.industry[0]} • {c.fundingStage}</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-slate-400 text-[16px] group-hover:text-[#137fec] transition-colors">chevron_right</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
