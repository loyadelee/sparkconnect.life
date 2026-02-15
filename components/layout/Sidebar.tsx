'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigationItems } from '@/lib/mockData';
// Note: We are mocking icons for now or using Lucide if installed.
// Assuming Lucide is installed as per package.json
import { LayoutDashboard, Heart, MessageCircle, Gamepad2, Gift, Settings, LogOut } from 'lucide-react';

const iconMap: any = {
    LayoutDashboard,
    Heart,
    MessageCircle,
    Gamepad2,
    Gift,
    Settings
};

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-screen bg-[#13131f] border-r border-[#2d2d44] flex flex-col fixed left-0 top-0">
            <div className="p-6 flex items-center justify-center border-b border-[#2d2d44]">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-[--color-primary] to-[--color-accent] bg-clip-text text-transparent">
                    Spark
                </h2>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-3">
                <ul className="space-y-2">
                    {navigationItems.map((item) => {
                        const Icon = iconMap[item.icon];
                        const isActive = pathname === item.href;

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-gradient-to-r from-[--color-primary] to-[#ff8787] text-white shadow-lg shadow-red-500/20'
                                            : 'text-gray-400 hover:bg-[#1e1e2f] hover:text-white'
                                        }`}
                                >
                                    {Icon && <Icon size={20} />}
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="p-4 border-t border-[#2d2d44]">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-white hover:bg-[#1e1e2f] rounded-xl transition-all">
                    <LogOut size={20} />
                    <span className="font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
}
