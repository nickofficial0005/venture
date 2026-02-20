import Sidebar from './Sidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#101922]">
            <Sidebar />
            <main className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#101922]">
                {children}
            </main>
        </div>
    );
}
