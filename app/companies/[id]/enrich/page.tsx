'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getCompanyById } from '@/app/lib/data';
import { EnrichmentResult } from '@/app/types';
import AIResultCard from '@/app/components/enrichment/AIResultCard';
import LoadingState from '@/app/components/enrichment/LoadingState';

export default function EnrichmentPage() {
    const params = useParams();
    const id = params.id as string;
    const company = getCompanyById(id);

    const [result, setResult] = useState<EnrichmentResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!company) return;

        async function enrich() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch('/api/enrich', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        companyId: company!.id,
                        url: company!.domain,
                        companyName: company!.name,
                    }),
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.error || 'Enrichment failed');
                }
                const data = await res.json();
                setResult(data);
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        }

        enrich();
    }, [company]);

    if (!company) {
        return (
            <div className="flex items-center justify-center min-h-screen text-slate-400 bg-[#101922]">
                Company not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#101922] text-white font-display">
            {/* Top Navigation */}
            <header className="flex items-center justify-between border-b border-[#283039] bg-[#111418] px-10 py-3 sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <Link href="/companies" className="flex items-center gap-4 text-white">
                        <div className="size-8 flex items-center justify-center text-[#137fec]">
                            <span className="material-symbols-outlined text-3xl">token</span>
                        </div>
                        <h2 className="text-lg font-bold tracking-tight">Scout AI</h2>
                    </Link>
                    <div className="hidden lg:flex items-center gap-9">
                        <Link href="/companies" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">Dashboard</Link>
                        <Link href="/lists" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">Portfolio</Link>
                        <span className="text-white text-sm font-bold border-b-2 border-[#137fec] pb-0.5">Discover</span>
                        <Link href="/lists" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">Watchlist</Link>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center justify-center size-10 rounded-lg hover:bg-[#283039] text-white transition-colors">
                        <span className="material-symbols-outlined text-[24px]">notifications</span>
                    </button>
                    <div className="size-10 rounded-full bg-gradient-to-br from-[#137fec] to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                        AV
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center py-8 px-4 sm:px-8 lg:px-12">
                <div className="w-full max-w-7xl flex flex-col gap-8">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm text-[#9dabb9]">
                        <Link href="/companies" className="hover:text-[#137fec] transition-colors">Discover</Link>
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                        <Link href={`/companies/${id}`} className="hover:text-[#137fec] transition-colors">{company.industry[0]}</Link>
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                        <span className="text-white font-medium">{company.name}</span>
                    </div>

                    {/* Company Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#283039]">
                        <div className="flex gap-6">
                            <div className={`size-20 rounded-xl ${company.logoColor} flex items-center justify-center shadow-lg text-white text-4xl font-bold shrink-0`}>
                                {company.logoInitial}
                            </div>
                            <div className="flex flex-col gap-1">
                                <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{company.name}</h1>
                                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[#9dabb9] text-sm items-center">
                                    <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                                        {company.location}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-slate-400" />
                                    <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">business</span>
                                        {company.industry.join(', ')}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-slate-400" />
                                    <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">monetization_on</span>
                                        {company.fundingStage}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-slate-400" />
                                    <a href={`https://${company.domain}`} target="_blank" rel="noopener noreferrer" className="text-[#137fec] hover:underline flex items-center gap-1">
                                        {company.domain}
                                        <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Link
                                href={`/companies/${id}`}
                                className="px-4 py-2.5 rounded-lg border border-[#3b4754] text-white font-semibold text-sm hover:bg-[#283039] transition-colors flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                                Back to Profile
                            </Link>
                            <button className="px-4 py-2.5 rounded-lg bg-[#137fec] hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-lg shadow-[#137fec]/20 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">bookmark</span>
                                Track Company
                            </button>
                        </div>
                    </div>

                    {/* Main Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left: Funding & Team */}
                        <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
                            {/* Funding History */}
                            <div className="bg-[#1c2630] rounded-xl border border-[#283039] p-6">
                                <h3 className="text-lg font-bold text-white mb-4">Funding History</h3>
                                <div className="relative pl-4 border-l border-[#3b4754] space-y-6">
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-1.5 size-2.5 rounded-full bg-[#137fec] border-2 border-[#1c2630]" />
                                        <p className="text-sm text-slate-400 mb-0.5">{company.lastRaised.date}</p>
                                        <p className="text-white font-bold">{company.fundingStage} — {company.lastRaised.amount}</p>
                                        <p className="text-xs text-slate-400 mt-1">Total: {company.totalRaised}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Key People */}
                            <div className="bg-[#1c2630] rounded-xl border border-[#283039] p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-white">Key People</h3>
                                    <a href="#" className="text-xs font-semibold text-[#137fec] hover:text-blue-400">View All</a>
                                </div>
                                <div className="space-y-4">
                                    {company.team.map((member) => (
                                        <div key={member.name} className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-xs">
                                                {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{member.name}</p>
                                                <p className="text-xs text-slate-400">{member.role}{member.former ? `, ex-${member.former}` : ''}</p>
                                            </div>
                                            <a href="#" className="ml-auto text-slate-400 hover:text-[#137fec] transition-colors">
                                                <span className="material-symbols-outlined text-[20px]">link</span>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right: AI Enrichment */}
                        <div className="lg:col-span-8 order-1 lg:order-2 space-y-8">
                            {loading && <LoadingState />}
                            {!loading && error && (
                                <div className="rounded-2xl bg-red-900/20 border border-red-800/40 p-8 text-center">
                                    <span className="material-symbols-outlined text-red-400 text-4xl mb-3 block">error</span>
                                    <h3 className="text-white font-bold text-lg mb-2">Enrichment Failed</h3>
                                    <p className="text-slate-400 text-sm">{error}</p>
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="mt-4 px-4 py-2 bg-[#137fec] text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            )}
                            {!loading && result && (
                                <AIResultCard result={result} companyName={company.name} />
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
