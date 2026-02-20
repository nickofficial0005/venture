import { Company } from '@/app/types';

function avatarColor(name: string): string {
    const colors = ['bg-indigo-600', 'bg-emerald-600', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500', 'bg-violet-600', 'bg-red-500', 'bg-cyan-600'];
    const idx = name.charCodeAt(0) % colors.length;
    return colors[idx];
}

export default function KeyTeam({ company }: { company: Company }) {
    return (
        <div className="rounded-xl bg-[#1a222c] p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Key Team</h3>
                <a href="#" className="text-xs font-medium text-[#137fec] hover:text-blue-400 transition-colors">
                    See All ({company.employees})
                </a>
            </div>
            <div className="space-y-4">
                {company.team.map((member) => (
                    <div key={member.name} className="flex items-center gap-3 group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                        <div className={`h-10 w-10 rounded-full flex-shrink-0 ${avatarColor(member.name)} flex items-center justify-center text-white font-bold text-sm ring-2 ring-slate-700`}>
                            {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white truncate group-hover:text-[#137fec] transition-colors">{member.name}</p>
                            <p className="text-xs text-slate-400 truncate">{member.role} {member.former ? `• ex-${member.former}` : ''}</p>
                        </div>
                        <span className="material-symbols-outlined text-slate-400 text-[18px]">open_in_new</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
