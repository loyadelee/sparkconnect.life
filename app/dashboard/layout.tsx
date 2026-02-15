import Sidebar from '@/components/layout/Sidebar';
import DailyRewardModal from '@/components/engagement/DailyRewardModal';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[--color-background]">
            <Sidebar />
            <main className="ml-64 min-h-screen p-8">
                {children}
            </main>
        </div>
    );
}
