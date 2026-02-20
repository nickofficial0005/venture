'use client';
import { useState } from 'react';

interface FilterPanelProps {
    industries: string[];
    selectedIndustries: string[];
    selectedStages: string[];
    minEmployees: number;
    maxEmployees: number;
    location: string;
    onIndustryChange: (industries: string[]) => void;
    onStageChange: (stages: string[]) => void;
    onEmployeeRangeChange: (min: number, max: number) => void;
    onLocationChange: (location: string) => void;
    onReset: () => void;
}

const ALL_INDUSTRIES = ['SaaS', 'Fintech', 'Biotech', 'Artificial Intelligence', 'HealthTech', 'CleanTech', 'Data', 'IoT', 'Cybersecurity', 'Analytics', 'B2B', 'Manufacturing'];
const ALL_STAGES = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series B+'];

const industryCounts: Record<string, number> = {
    'SaaS': 1200, 'Fintech': 842, 'Biotech': 320, 'Artificial Intelligence': 605,
    'HealthTech': 410, 'CleanTech': 278, 'Data': 190, 'IoT': 145,
    'Cybersecurity': 390, 'Analytics': 260, 'B2B': 980, 'Manufacturing': 210,
};

export default function FilterPanel({
    selectedIndustries,
    selectedStages,
    minEmployees,
    maxEmployees,
    location,
    onIndustryChange,
    onStageChange,
    onEmployeeRangeChange,
    onLocationChange,
    onReset,
}: FilterPanelProps) {
    const [showMoreIndustries, setShowMoreIndustries] = useState(false);
    const visibleIndustries = showMoreIndustries ? ALL_INDUSTRIES : ALL_INDUSTRIES.slice(0, 5);

    function toggleIndustry(industry: string) {
        if (selectedIndustries.includes(industry)) {
            onIndustryChange(selectedIndustries.filter((i) => i !== industry));
        } else {
            onIndustryChange([...selectedIndustries, industry]);
        }
    }

    function toggleStage(stage: string) {
        if (selectedStages.includes(stage)) {
            onStageChange(selectedStages.filter((s) => s !== stage));
        } else {
            onStageChange([...selectedStages, stage]);
        }
    }

    return (
        <div className="w-80 flex-shrink-0 border-r border-[#2d3640] bg-[#111418] overflow-y-auto p-5 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Filters</h3>
                <button onClick={onReset} className="text-xs text-[#137fec] hover:text-blue-400 font-medium transition-colors">
                    Reset All
                </button>
            </div>

            {/* Industry */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold text-[#94a3b8] uppercase">Industry</label>
                    <span className="material-symbols-outlined text-slate-400 text-[16px]">expand_less</span>
                </div>
                <div className="space-y-2">
                    {visibleIndustries.map((industry) => (
                        <label key={industry} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedIndustries.includes(industry)}
                                onChange={() => toggleIndustry(industry)}
                                className="w-4 h-4 rounded border-gray-600 text-[#137fec] focus:ring-[#137fec] bg-transparent accent-[#137fec]"
                            />
                            <span className="text-sm text-slate-300 group-hover:text-[#137fec] transition-colors flex-1">
                                {industry}
                            </span>
                            <span className="text-xs text-slate-500">{industryCounts[industry]?.toLocaleString() ?? '—'}</span>
                        </label>
                    ))}
                    <button
                        onClick={() => setShowMoreIndustries(!showMoreIndustries)}
                        className="text-xs text-slate-500 hover:text-[#137fec] mt-2 flex items-center gap-1 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[14px]">{showMoreIndustries ? 'remove' : 'add'}</span>
                        {showMoreIndustries ? 'Show less' : 'Show more'}
                    </button>
                </div>
            </div>

            {/* Funding Stage */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold text-[#94a3b8] uppercase">Funding Stage</label>
                </div>
                <div className="flex flex-wrap gap-2">
                    {ALL_STAGES.map((stage) => (
                        <button
                            key={stage}
                            onClick={() => toggleStage(stage)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${selectedStages.includes(stage)
                                    ? 'bg-[#137fec]/10 border-[#137fec] text-[#137fec]'
                                    : 'bg-[#1c242c] border-[#2d3640] text-slate-300 hover:border-[#137fec] hover:text-[#137fec]'
                                }`}
                        >
                            {stage}
                        </button>
                    ))}
                </div>
            </div>

            {/* Employee Count */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold text-[#94a3b8] uppercase">Employee Count</label>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>1</span>
                        <span>500+</span>
                    </div>
                    <input
                        type="range"
                        min={1}
                        max={500}
                        value={maxEmployees}
                        onChange={(e) => onEmployeeRangeChange(minEmployees, Number(e.target.value))}
                        className="w-full"
                    />
                    <div className="flex items-center gap-2 mt-2">
                        <input
                            type="number"
                            value={minEmployees}
                            onChange={(e) => onEmployeeRangeChange(Number(e.target.value), maxEmployees)}
                            className="w-16 p-1 text-xs text-center bg-[#1c242c] border border-[#2d3640] rounded text-white focus:border-[#137fec] focus:outline-none"
                        />
                        <span className="text-slate-400">-</span>
                        <input
                            type="number"
                            value={maxEmployees}
                            onChange={(e) => onEmployeeRangeChange(minEmployees, Number(e.target.value))}
                            className="w-16 p-1 text-xs text-center bg-[#1c242c] border border-[#2d3640] rounded text-white focus:border-[#137fec] focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Location */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-semibold text-[#94a3b8] uppercase">Location</label>
                </div>
                <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">location_on</span>
                    <input
                        type="text"
                        value={location}
                        onChange={(e) => onLocationChange(e.target.value)}
                        placeholder="Enter city or country"
                        className="w-full py-2 pl-9 pr-3 text-sm bg-[#1c242c] border border-[#2d3640] rounded-lg text-white focus:ring-1 focus:ring-[#137fec] focus:border-[#137fec] focus:outline-none placeholder-slate-500"
                    />
                </div>
            </div>
        </div>
    );
}
