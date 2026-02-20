import { getCompanyById } from '@/app/lib/data';
import { notFound } from 'next/navigation';
import CompanyHeader from '@/app/components/profile/CompanyHeader';
import MetricsGrid from '@/app/components/profile/MetricsGrid';
import OverviewCard from '@/app/components/profile/OverviewCard';
import SignalTimeline from '@/app/components/profile/SignalTimeline';
import PrivateNotes from '@/app/components/profile/PrivateNotes';
import KeyTeam from '@/app/components/profile/KeyTeam';
import SimilarCompanies from '@/app/components/profile/SimilarCompanies';
import Link from 'next/link';

type Props = { params: Promise<{ id: string }> };

export default async function CompanyProfilePage({ params }: Props) {
    const { id } = await params;
    const company = getCompanyById(id);

    if (!company) notFound();

    return (
        <div className="flex-1 min-h-0 overflow-y-auto bg-[#101922]">
            {/* Top nav bar for profile context */}
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-[#101922] px-6 py-3">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 text-white">
                        <div className="size-8 text-[#137fec]">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-bold tracking-tight">Scout AI</h2>
                    </div>
                    <nav className="hidden md:flex items-center gap-6">
                        <Link href="/companies" className="text-slate-400 hover:text-[#137fec] text-sm font-medium transition-colors">Discover</Link>
                        <Link href="#" className="text-[#137fec] text-sm font-medium border-b border-[#137fec] pb-0.5">Track</Link>
                        <Link href="/lists" className="text-slate-400 hover:text-[#137fec] text-sm font-medium transition-colors">Portfolio</Link>
                        <Link href="/lists" className="text-slate-400 hover:text-[#137fec] text-sm font-medium transition-colors">Reports</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </span>
                        <input
                            className="w-64 rounded-lg bg-[#1a222c] border-none py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-[#137fec] focus:outline-none"
                            placeholder="Search companies, people..."
                            type="text"
                        />
                    </div>
                    <div className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-[#137fec] to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                        AV
                    </div>
                </div>
            </header>

            <main className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-[1440px] mx-auto">
                <CompanyHeader company={company} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-8 flex flex-col gap-8">
                        <MetricsGrid company={company} />
                        <OverviewCard company={company} />
                        <SignalTimeline company={company} />
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <PrivateNotes companyId={company.id} />
                        <KeyTeam company={company} />
                        <SimilarCompanies company={company} />
                    </div>
                </div>
            </main>
        </div>
    );
}
