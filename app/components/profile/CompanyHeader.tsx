'use client';
import { Company } from '@/app/types';
import Link from 'next/link';
import { useState } from 'react';
import { isCompanySaved, getLists, addCompanyToList } from '@/app/lib/localStorage';

function stageBadgeClass(stage: string) {
    switch (stage) {
        case 'Seed': return 'bg-purple-900/30 text-purple-400 border border-purple-900/40';
        case 'Series A': return 'bg-[#137fec]/10 text-[#137fec] border border-[#137fec]/20';
        case 'Series B': return 'bg-blue-900/20 text-blue-400 border border-blue-900/30';
        default: return 'bg-gray-800 text-gray-300 border border-gray-700';
    }
}

export default function CompanyHeader({ company }: { company: Company }) {
    const [saved, setSaved] = useState(() => isCompanySaved(company.id));
    const [showListPicker, setShowListPicker] = useState(false);

    function handleSave() {
        if (!saved) setShowListPicker(true);
        else setSaved(false);
    }

    function saveToList(listId: string) {
        addCompanyToList(listId, company.id);
        setSaved(true);
        setShowListPicker(false);
    }

    return (
        <div className="mb-8 rounded-xl bg-[#1a222c] border border-slate-800 shadow-sm relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#137fec]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 p-6 flex flex-col gap-5">
                {/* ── Row 1: Logo + Company Info ── */}
                <div className="flex gap-5 items-start">
                    <div className={`h-20 w-20 flex-shrink-0 rounded-xl ${company.logoColor} flex items-center justify-center text-white text-4xl font-bold`}>
                        {company.logoInitial}
                    </div>

                    <div className="flex-1 min-w-0">
                        {/* Name + badges */}
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h1 className="text-2xl font-bold text-white tracking-tight">{company.name}</h1>
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${stageBadgeClass(company.fundingStage)}`}>
                                {company.fundingStage}
                            </span>
                            {company.industry.map((ind) => (
                                <span key={ind} className="inline-flex items-center rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-400 border border-slate-700">
                                    {ind}
                                </span>
                            ))}
                            <span className="inline-flex items-center rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-400 border border-slate-700">
                                {company.location}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-slate-400 text-base leading-relaxed">{company.shortDesc}</p>

                        {/* Links */}
                        <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                            <a href={`https://${company.domain}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#137fec] transition-colors">
                                <span className="material-symbols-outlined text-[18px]">language</span>
                                {company.domain}
                            </a>
                            <a href="#" className="flex items-center gap-1.5 hover:text-[#137fec] transition-colors">
                                <span className="material-symbols-outlined text-[18px]">link</span>
                                LinkedIn
                            </a>
                            <a href="#" className="flex items-center gap-1.5 hover:text-[#137fec] transition-colors">
                                <span className="material-symbols-outlined text-[18px]">mail</span>
                                Contact
                            </a>
                        </div>
                    </div>
                </div>

                {/* ── Row 2: Action Buttons (always full-width row, right-aligned) ── */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-700/50 flex-wrap">
                    {/* Share */}
                    <button className="inline-flex items-center gap-2 rounded-lg bg-slate-800 border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">ios_share</span>
                        Share
                    </button>

                    {/* Save to List */}
                    <div className="relative">
                        <button
                            onClick={handleSave}
                            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all ${saved ? 'bg-green-700 hover:bg-green-600' : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'
                                }`}
                        >
                            <span
                                className="material-symbols-outlined text-[18px]"
                                style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}
                            >
                                bookmark
                            </span>
                            {saved ? 'Saved' : 'Save to List'}
                        </button>

                        {showListPicker && (
                            <div className="absolute right-0 mt-2 w-56 bg-[#1c242c] border border-[#2d3640] rounded-xl shadow-xl z-20 p-2">
                                <p className="text-xs text-slate-400 px-2 py-1 mb-1 font-semibold uppercase tracking-wide">Choose a list</p>
                                {getLists().map((list) => (
                                    <button
                                        key={list.id}
                                        onClick={() => saveToList(list.id)}
                                        className="w-full text-left px-3 py-2 text-sm text-white hover:bg-[#283039] rounded-lg transition-colors flex items-center gap-2"
                                    >
                                        <span className="material-symbols-outlined text-[16px] text-[#137fec]">list</span>
                                        {list.name}
                                    </button>
                                ))}
                                <button onClick={() => setShowListPicker(false)} className="w-full text-left px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors">
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>

                    {/* AI Enrich — primary CTA */}
                    <Link
                        href={`/companies/${company.id}/enrich`}
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#137fec] to-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#137fec]/20 hover:opacity-90 transition-all"
                    >
                        <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                        AI Enrich
                    </Link>
                </div>
            </div>
        </div>
    );
}
