'use client';
import { useState, useMemo } from 'react';
import { getAllCompanies, searchCompanies } from '@/app/lib/data';
import FilterPanel from '@/app/components/directory/FilterPanel';
import CompanyTable from '@/app/components/directory/CompanyTable';

const PER_PAGE = 5;

export default function CompaniesPage() {
    const allCompanies = getAllCompanies();

    const [query, setQuery] = useState('');
    const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
    const [selectedStages, setSelectedStages] = useState<string[]>([]);
    const [minEmployees, setMinEmployees] = useState(1);
    const [maxEmployees, setMaxEmployees] = useState(500);
    const [location, setLocation] = useState('');
    const [page, setPage] = useState(1);

    const filtered = useMemo(
        () => searchCompanies(query, selectedIndustries, selectedStages, minEmployees, maxEmployees, location),
        [query, selectedIndustries, selectedStages, minEmployees, maxEmployees, location]
    );

    const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

    function handleReset() {
        setSelectedIndustries([]);
        setSelectedStages([]);
        setMinEmployees(1);
        setMaxEmployees(500);
        setLocation('');
        setQuery('');
        setPage(1);
    }

    function handleFilterChange() {
        setPage(1);
    }

    return (
        <>
            {/* Top Header */}
            <header className="h-16 border-b border-[#2d3640] flex items-center justify-between px-6 bg-[#111418] z-10 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <h2 className="text-lg font-semibold text-white">Directory</h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#1c242c] border border-[#2d3640] text-xs text-[#94a3b8]">
                        {filtered.length.toLocaleString() + ' / ' + allCompanies.length.toLocaleString()} Companies
                    </span>
                </div>

                {/* Search */}
                <div className="flex-1 max-w-lg mx-6 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-gray-500 text-[20px]">search</span>
                    </div>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => { setQuery(e.target.value); handleFilterChange(); }}
                        placeholder="Search companies, investors, or keywords..."
                        className="block w-full rounded-lg border-0 py-2 pl-10 pr-12 text-white bg-[#1c2127] ring-1 ring-inset ring-[#2d3640] placeholder-gray-500 focus:ring-2 focus:ring-inset focus:ring-[#137fec] sm:text-sm focus:outline-none"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <kbd className="inline-flex items-center border border-gray-600 rounded px-2 text-[10px] font-sans font-medium text-gray-500">⌘K</kbd>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center h-9 px-3 rounded-lg border border-[#2d3640] text-slate-300 hover:bg-[#1c242c] transition-colors text-sm font-medium gap-2">
                        <span className="material-symbols-outlined text-[18px]">ios_share</span>
                        Export
                    </button>
                    <button className="flex items-center justify-center h-9 px-3 rounded-lg bg-[#137fec] hover:bg-[#137fec]/90 text-white transition-colors text-sm font-medium gap-2 shadow-lg shadow-[#137fec]/20">
                        <span className="material-symbols-outlined text-[18px]">bookmark_add</span>
                        Save Search
                    </button>
                </div>
            </header>

            {/* Content Area */}
            <div className="flex flex-1 overflow-hidden">
                <FilterPanel
                    industries={[]}
                    selectedIndustries={selectedIndustries}
                    selectedStages={selectedStages}
                    minEmployees={minEmployees}
                    maxEmployees={maxEmployees}
                    location={location}
                    onIndustryChange={(v) => { setSelectedIndustries(v); handleFilterChange(); }}
                    onStageChange={(v) => { setSelectedStages(v); handleFilterChange(); }}
                    onEmployeeRangeChange={(min, max) => { setMinEmployees(min); setMaxEmployees(max); handleFilterChange(); }}
                    onLocationChange={(v) => { setLocation(v); handleFilterChange(); }}
                    onReset={handleReset}
                />
                <CompanyTable
                    companies={paginated}
                    totalCount={filtered.length}
                    page={page}
                    perPage={PER_PAGE}
                    onPageChange={setPage}
                />
            </div>
        </>
    );
}
