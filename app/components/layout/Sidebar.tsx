'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { href: '/companies', icon: 'domain', label: 'Company Directory' },
    { href: '/lists', icon: 'bookmarks', label: 'My Lists' },
    { href: '/lists?tab=saved', icon: 'bookmark', label: 'Saved Searches' },
    { href: '/trends', icon: 'insights', label: 'Market Trends' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 flex-shrink-0 border-r border-[#2d3640] bg-[#111418] flex flex-col justify-between h-full">
            <div className="flex flex-col gap-2 p-4">
                {/* Logo */}
                <div className="flex items-center gap-3 px-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#137fec] to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                        V
                    </div>
                    <span className="text-white text-lg font-semibold tracking-tight">VentureScout</span>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-1">
                    {navItems.map((item) => {
                        const isActive = item.href === '/companies'
                            ? pathname.startsWith('/companies')
                            : item.href === '/lists'
                                ? pathname === '/lists' && !pathname.includes('saved')
                                : pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive
                                        ? 'bg-[#283039] text-[#137fec]'
                                        : 'text-[#94a3b8] hover:text-white hover:bg-[#283039]/50'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                                <span className="text-sm font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom user section */}
            <div className="p-4 border-t border-[#2d3640]">
                <div className="flex items-center gap-3 mb-4">
                    <div
                        className="rounded-full size-10 ring-2 ring-[#2d3640] bg-gradient-to-br from-[#137fec] to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    >
                        AV
                    </div>
                    <div className="flex flex-col min-w-0">
                        <p className="text-white text-sm font-medium leading-none mb-1 truncate">Alex Venture</p>
                        <p className="text-[#9dabb9] text-xs">alex@vcpartners.com</p>
                    </div>
                </div>
                <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#94a3b8] hover:text-white transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">settings</span>
                    <span className="text-sm font-medium">Settings</span>
                </Link>
            </div>
        </aside>
    );
}
