'use client';
import { useState, useEffect } from 'react';
import AppShell from '@/app/components/layout/AppShell';
import { SavedList, SavedSearch } from '@/app/types';
import { getLists, getSavedSearches, createList, createSavedSearch } from '@/app/lib/localStorage';

type Tab = 'Saved Searches' | 'Curated Lists' | 'Watchlists';

function timeAgo(iso: string): string {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 5) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}

function SearchCard({ search }: { search: SavedSearch }) {
    return (
        <div className="group relative flex flex-col bg-[#1c242e] rounded-xl border border-[#2a3645] hover:border-[#137fec] transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#137fec]/5 overflow-hidden">
            {search.heroImage && (
                <div className="h-28 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('${search.heroImage}')` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                        {search.autoUpdate && (
                            <span className="bg-[#137fec]/90 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Auto-Updates On</span>
                        )}
                    </div>
                </div>
            )}
            <div className="p-5 flex flex-col flex-1 gap-4">
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-extrabold text-white group-hover:text-[#137fec] transition-colors">{search.name}</h3>
                        {!search.autoUpdate && (
                            <span className="material-symbols-outlined text-amber-500 text-[18px]" title="Paused">pause_circle</span>
                        )}
                        {search.autoUpdate && !search.heroImage && (
                            <span className="size-2 rounded-full bg-emerald-500 mt-2 animate-pulse block" />
                        )}
                    </div>
                    <p className="text-xs text-[#94a3b8] uppercase tracking-wide font-semibold">{search.criteria}</p>
                </div>
                <div className="flex flex-col gap-1 mt-auto">
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white font-mono">{search.resultCount}</span>
                        <span className="text-sm text-[#94a3b8]">Companies found</span>
                    </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#2a3645]/50">
                    <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                        <span className="material-symbols-outlined text-[14px]">history</span>
                        Run {timeAgo(search.lastRun)}
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 rounded hover:bg-white/5 text-slate-400 transition-colors" title="Export CSV">
                            <span className="material-symbols-outlined text-[20px]">download</span>
                        </button>
                        <button className="px-3 py-1.5 rounded bg-[#137fec] text-white text-xs font-bold flex items-center gap-1 hover:bg-blue-600 transition-colors shadow-lg shadow-[#137fec]/20">
                            <span className="material-symbols-outlined text-[14px]">play_arrow</span>
                            Run
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ListCard({ list }: { list: SavedList }) {
    return (
        <div className="group relative flex flex-col bg-[#1c242e] rounded-xl border border-[#2a3645] hover:border-[#137fec] transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#137fec]/5">
            <div className="p-5 flex flex-col flex-1 gap-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-extrabold text-white group-hover:text-[#137fec] transition-colors">{list.name}</h3>
                        <p className="text-xs text-[#94a3b8] uppercase tracking-wide font-semibold mt-1">{list.description}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${list.type === 'watchlist' ? 'bg-indigo-500/90 text-white' : 'bg-[#137fec]/90 text-white'}`}>
                        {list.type}
                    </span>
                </div>
                <div className="flex items-baseline gap-2 mt-auto">
                    <span className="text-3xl font-bold text-white font-mono">{list.companyIds.length}</span>
                    <span className="text-sm text-[#94a3b8]">Companies</span>
                </div>
                <div className="pt-4 border-t border-[#2a3645]/50 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                        <span className="material-symbols-outlined text-[14px]">edit_calendar</span>
                        Updated {timeAgo(list.updatedAt)}
                    </div>
                    <button className="px-3 py-1.5 rounded bg-[#283039] text-white text-xs font-bold hover:bg-[#137fec] transition-all">
                        View List
                    </button>
                </div>
            </div>
        </div>
    );
}

function CreateCard({ onCreated }: { onCreated: () => void }) {
    const [creating, setCreating] = useState(false);
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');

    function handleCreate() {
        if (!name.trim()) return;
        createList(name.trim(), desc.trim());
        setName(''); setDesc(''); setCreating(false);
        onCreated();
    }

    if (creating) {
        return (
            <div className="relative flex flex-col min-h-[220px] bg-[#1c242e] rounded-xl border border-[#137fec] p-5 gap-3">
                <h3 className="text-base font-bold text-white">New List</h3>
                <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="List name"
                    className="w-full bg-[#101922] border border-[#2a3645] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#137fec] focus:outline-none"
                />
                <input
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Description (optional)"
                    className="w-full bg-[#101922] border border-[#2a3645] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#137fec] focus:outline-none"
                />
                <div className="flex gap-2 mt-auto">
                    <button onClick={() => setCreating(false)} className="flex-1 py-2 rounded-lg border border-[#2a3645] text-slate-400 text-sm hover:text-white transition-colors">Cancel</button>
                    <button onClick={handleCreate} className="flex-1 py-2 rounded-lg bg-[#137fec] text-white text-sm font-bold hover:bg-blue-600 transition-colors">Create</button>
                </div>
            </div>
        );
    }

    return (
        <div
            onClick={() => setCreating(true)}
            className="group relative flex flex-col items-center justify-center min-h-[220px] bg-[#1c242e]/30 rounded-xl border border-dashed border-[#2a3645] hover:border-[#137fec] transition-all duration-300 cursor-pointer"
        >
            <div className="size-14 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#137fec] group-hover:text-white transition-colors text-slate-400">
                <span className="material-symbols-outlined text-[28px]">add</span>
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-[#137fec] transition-colors">Create New Search</h3>
            <p className="text-sm text-[#94a3b8] mt-1 text-center px-8">Start a new query to discover companies.</p>
        </div>
    );
}

export default function ListsPage() {
    const [activeTab, setActiveTab] = useState<Tab>('Saved Searches');
    const [searches, setSearches] = useState<SavedSearch[]>([]);
    const [lists, setLists] = useState<SavedList[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    function loadData() {
        setSearches(getSavedSearches());
        setLists(getLists());
    }

    useEffect(() => { loadData(); }, []);

    const filteredSearches = searches.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredLists = lists.filter(l => {
        const matchesQuery = l.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = activeTab === 'Curated Lists' ? l.type === 'list' : activeTab === 'Watchlists' ? l.type === 'watchlist' : true;
        return matchesQuery && matchesType;
    });

    return (
        <AppShell>
            <div className="flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2a3645] bg-[#101922]/50 backdrop-blur-md sticky top-0 z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Lists &amp; Saved Searches</h2>
                        <p className="text-[#94a3b8] text-sm mt-1">Manage your proprietary deal flow and tracking lists.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center justify-center size-10 rounded-lg border border-[#2a3645] text-[#94a3b8] hover:text-[#137fec] hover:border-[#137fec] transition-colors bg-[#1c242e]">
                            <span className="material-symbols-outlined">grid_view</span>
                        </button>
                        <button
                            onClick={() => {
                                const name = prompt('Search name:');
                                if (name) { createSavedSearch(name, 'Custom filter', {}); loadData(); }
                            }}
                            className="h-10 px-4 bg-[#137fec] hover:bg-blue-600 text-white text-sm font-bold rounded-lg shadow-lg shadow-[#137fec]/25 flex items-center gap-2 transition-all active:scale-95"
                        >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            Create New List
                        </button>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto flex flex-col gap-6">
                        {/* Tabs & Filters */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-[#2a3645]">
                            <div className="flex gap-8">
                                {(['Saved Searches', 'Curated Lists', 'Watchlists'] as Tab[]).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`relative pb-4 text-sm tracking-wide transition-colors font-medium ${activeTab === tab
                                                ? 'text-white font-bold'
                                                : 'text-[#94a3b8] hover:text-slate-300'
                                            }`}
                                    >
                                        {tab}
                                        {activeTab === tab && (
                                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#137fec] rounded-t-full" />
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <div className="relative group w-full md:w-64">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#137fec] transition-colors">search</span>
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-[#1c242e] border border-[#2a3645] rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] transition-all"
                                        placeholder="Search saved items..."
                                        type="text"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Card Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activeTab === 'Saved Searches' && filteredSearches.map((s) => (
                                <SearchCard key={s.id} search={s} />
                            ))}
                            {activeTab !== 'Saved Searches' && filteredLists.map((l) => (
                                <ListCard key={l.id} list={l} />
                            ))}
                            <CreateCard onCreated={loadData} />
                        </div>

                        {/* Pagination footer */}
                        <div className="flex items-center justify-between pt-6 border-t border-[#2a3645] mt-4">
                            <p className="text-sm text-[#94a3b8]">
                                Showing {activeTab === 'Saved Searches' ? filteredSearches.length : filteredLists.length} items
                            </p>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 rounded-lg border border-[#2a3645] text-slate-300 text-sm font-medium hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed" disabled>Previous</button>
                                <button className="px-4 py-2 rounded-lg border border-[#2a3645] text-slate-300 text-sm font-medium hover:bg-white/5">Next</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}
