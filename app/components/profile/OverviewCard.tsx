import { Company } from '@/app/types';

export default function OverviewCard({ company }: { company: Company }) {
    const paragraphs = company.overview.split('\n\n');

    return (
        <div className="rounded-xl bg-[#1a222c] p-6 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#137fec]">description</span>
                Overview
            </h3>
            <div className="text-slate-300 leading-relaxed space-y-4">
                {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-3">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                    {company.techStack.map((tech) => (
                        <span key={tech} className="inline-flex items-center rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
