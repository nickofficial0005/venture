'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Company } from '@/app/types';

type SortField = 'name' | 'lastRaised' | 'employees' | 'fundingStage';
type SortDir = 'asc' | 'desc';

const STAGE_ORDER = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series B+', 'Series C+'];

function stageBadgeClass(stage: string) {
    switch (stage) {
        case 'Pre-Seed': return 'bg-gray-800 text-gray-300 border border-gray-700';
        case 'Seed': return 'bg-purple-900/30 text-purple-400 border border-purple-900/40';
        case 'Series A': return 'bg-blue-900/20 text-blue-400 border border-blue-900/30';
        case 'Series B': return 'bg-blue-900/20 text-blue-400 border border-blue-900/30';
        case 'Series B+': return 'bg-indigo-900/20 text-indigo-400 border border-indigo-900/30';
        default: return 'bg-gray-800 text-gray-300 border border-gray-700';
    }
}

function badgeClass(badge: string | null) {
    if (badge === 'Trending') return 'bg-green-900/30 text-green-400';
    if (badge === 'Hot') return 'bg-amber-900/30 text-amber-400';
    return '';
}

interface CompanyTableProps {
    companies: Company[];
    totalCount: number;
    page: number;
    perPage: number;
    onPageChange: (page: number) => void;
}

export default function CompanyTable({ companies, totalCount, page, perPage, onPageChange }: CompanyTableProps) {
    const [sortField, setSortField] = useState<SortField>('lastRaised');
    const [sortDir, setSortDir] = useState<SortDir>('desc');
    const [selected, setSelected] = useState<Set<string>>(new Set());

    function handleSort(field: SortField) {
        if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('desc'); }
    }

    function parseAmount(raw: string): number {
        const n = parseFloat(raw.replace(/[$MmKk,]/g, ''));
        if (raw.toLowerCase().endsWith('m')) return n * 1_000_000;
        if (raw.toLowerCase().endsWith('k')) return n * 1_000;
        return n;
    }

    const sorted = [...companies].sort((a, b) => {
        let cmp = 0;
        if (sortField === 'name') cmp = a.name.localeCompare(b.name);
        else if (sortField === 'lastRaised') cmp = parseAmount(a.lastRaised.amount) - parseAmount(b.lastRaised.amount);
        else if (sortField === 'employees') cmp = a.employees - b.employees;
        else if (sortField === 'fundingStage') cmp = STAGE_ORDER.indexOf(a.fundingStage) - STAGE_ORDER.indexOf(b.fundingStage);
        return sortDir === 'asc' ? cmp : -cmp;
    });

    const totalPages = Math.ceil(totalCount / perPage);
    const start = (page - 1) * perPage + 1;
    const end = Math.min(page * perPage, totalCount);

    function toggleSelect(id: string) {
        const next = new Set(selected);
        if (next.has(id)) next.delete(id); else next.add(id);
        setSelected(next);
    }

    function SortIcon({ field }: { field: SortField }) {
        if (sortField !== field) return <span className="material-symbols-outlined text-[14px] text-slate-600">unfold_more</span>;
        return <span className="material-symbols-outlined text-[14px] text-[#137fec]">{sortDir === 'asc' ? 'arrow_upward' : 'arrow_downward'}</span>;
    }

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-[#111418]">
            {/* Table Actions Bar */}
            <div className="p-4 border-b border-[#2d3640] flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400">Sort by:</span>
                    <button
                        onClick={() => handleSort('lastRaised')}
                        className="flex items-center gap-1 text-sm font-medium text-white hover:text-[#137fec] transition-colors"
                    >
                        Last Funding Date
                        <SortIcon field="lastRaised" />
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-[#1c242c] transition-colors">
                        <span className="material-symbols-outlined text-[20px]">view_module</span>
                    </button>
                    <button className="p-1.5 text-[#137fec] bg-[#137fec]/10 rounded-md">
                        <span className="material-symbols-outlined text-[20px]">view_list</span>
                    </button>
                </div>
            </div>

            {/* Table Area */}
            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#1c2127] sticky top-0 z-10">
                        <tr>
                            <th className="py-3 px-4 w-12 border-b border-[#2d3640]">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-transparent accent-[#137fec]" />
                            </th>
                            <th
                                className="py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider border-b border-[#2d3640] w-[300px] cursor-pointer"
                                onClick={() => handleSort('name')}
                            >
                                <span className="flex items-center gap-1">Company <SortIcon field="name" /></span>
                            </th>
                            <th className="py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider border-b border-[#2d3640]">Industry</th>
                            <th
                                className="py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider border-b border-[#2d3640] cursor-pointer"
                                onClick={() => handleSort('fundingStage')}
                            >
                                <span className="flex items-center gap-1">Stage <SortIcon field="fundingStage" /></span>
                            </th>
                            <th
                                className="py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider border-b border-[#2d3640] cursor-pointer"
                                onClick={() => handleSort('lastRaised')}
                            >
                                <span className="flex items-center gap-1">Last Raised <SortIcon field="lastRaised" /></span>
                            </th>
                            <th className="py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider border-b border-[#2d3640] text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2d3640]">
                        {sorted.length === 0 && (
                            <tr>
                                <td colSpan={6} className="py-20 text-center text-slate-500 text-sm">
                                    <span className="material-symbols-outlined text-4xl block mb-3 text-slate-600">search_off</span>
                                    No companies match your filters.
                                </td>
                            </tr>
                        )}
                        {sorted.map((company) => (
                            <tr key={company.id} className="group hover:bg-[#1c242c]/50 transition-colors">
                                <td className="py-4 px-4 align-top pt-5">
                                    <input
                                        type="checkbox"
                                        checked={selected.has(company.id)}
                                        onChange={() => toggleSelect(company.id)}
                                        className="w-4 h-4 rounded border-gray-600 bg-transparent accent-[#137fec]"
                                    />
                                </td>
                                <td className="py-4 px-4 align-top">
                                    <div className="flex gap-3">
                                        <div className={`w-10 h-10 rounded-lg ${company.logoColor} flex-shrink-0 flex items-center justify-center text-white text-lg font-bold`}>
                                            {company.logoInitial}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-white">{company.name}</span>
                                                {company.badge && (
                                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${badgeClass(company.badge)}`}>
                                                        {company.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-slate-400 line-clamp-2 max-w-xs">{company.shortDesc}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-4 align-top pt-5">
                                    <div className="flex flex-wrap gap-1.5">
                                        {company.industry.slice(0, 2).map((ind) => (
                                            <span key={ind} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#1c242c] text-slate-300 border border-[#2d3640]">
                                                {ind}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-4 px-4 align-top pt-5">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stageBadgeClass(company.fundingStage)}`}>
                                        {company.fundingStage}
                                    </span>
                                </td>
                                <td className="py-4 px-4 align-top pt-5">
                                    <div className="text-sm text-white font-medium">{company.lastRaised.amount}</div>
                                    <div className="text-xs text-slate-500">{company.lastRaised.date}</div>
                                </td>
                                <td className="py-4 px-4 align-top pt-4 text-right">
                                    <Link
                                        href={`/companies/${company.id}`}
                                        className="invisible group-hover:visible px-3 py-1.5 text-xs font-medium text-[#137fec] bg-[#137fec]/10 hover:bg-[#137fec]/20 rounded-md transition-colors"
                                    >
                                        View Profile
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t border-[#2d3640] bg-[#111418]">
                <p className="text-xs text-slate-400">
                    Showing <span className="font-medium text-white">{start}</span> to{' '}
                    <span className="font-medium text-white">{end}</span> of{' '}
                    <span className="font-medium text-white">{totalCount.toLocaleString()}</span> results
                </p>
                <div className="flex gap-2">
                    <button
                        onClick={() => onPageChange(page - 1)}
                        disabled={page === 1}
                        className="px-3 py-1 text-xs font-medium rounded-md border border-[#2d3640] text-slate-300 hover:bg-[#1c242c] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => onPageChange(page + 1)}
                        disabled={page >= totalPages}
                        className="px-3 py-1 text-xs font-medium rounded-md border border-[#2d3640] text-slate-300 hover:bg-[#1c242c] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
