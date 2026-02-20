import { Company } from '@/app/types';

interface MetricsGridProps {
    company: Company;
}

export default function MetricsGrid({ company }: MetricsGridProps) {
    const metrics = [
        {
            label: 'Valuation',
            value: company.valuation,
            sub: '+15% vs last round',
            icon: 'trending_up',
            positive: true,
        },
        {
            label: 'Total Raised',
            value: company.totalRaised,
            sub: `Last: ${company.fundingStage} (${company.lastRaised.amount})`,
            icon: null,
            positive: null,
        },
        {
            label: 'Employees',
            value: company.employees.toString(),
            sub: '+12 this quarter',
            icon: 'group_add',
            positive: true,
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {metrics.map((m) => (
                <div key={m.label} className="rounded-xl bg-[#1a222c] p-5 border border-slate-800">
                    <p className="text-sm font-medium text-slate-400 mb-1">{m.label}</p>
                    <p className="text-2xl font-bold text-white tracking-tight">{m.value}</p>
                    <div className={`mt-2 text-xs font-medium flex items-center gap-1 ${m.positive ? 'text-emerald-500' : 'text-slate-500'}`}>
                        {m.icon && <span className="material-symbols-outlined text-[14px]">{m.icon}</span>}
                        {m.sub}
                    </div>
                </div>
            ))}
        </div>
    );
}
